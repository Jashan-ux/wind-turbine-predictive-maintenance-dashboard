import Array "mo:core/Array";
import List "mo:core/List";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  type Timestamp = Int;

  type MaintenanceAction = {
    timestamp : Timestamp;
    action : Text;
    notes : Text;
    cost : Float;
    downtimeHours : Float;
  };

  type SensorReading = {
    timestamp : Timestamp;
    gearboxTemp : Float;
    rpm : Float;
    powerEfficiency : Float;
    vibration : Float;
    phaseCurrent : Float;
    drivetrainRatio : Float;
    turbulenceIntensity : Float;
    reactivePowerRatio : Float;
  };

  type TurbineMetrics = {
    id : Text;
    healthScore : Float;
    riskLevel : Text;
    failureProbability : Float;
    remainingUsefulLife : Float;
    sensorReadings : [SensorReading];
    shapContributions : [Float];
    maintenanceEvents : [MaintenanceAction];
  };

  type FleetMetrics = {
    totalSavings : Float;
    costAvoidance : Float;
    falseAlarmCosts : Float;
    roi : Float;
    confusionMatrix : {
      truePositive : Int;
      falsePositive : Int;
      trueNegative : Int;
      falseNegative : Int;
    };
    rocAuc : Float;
    prAuc : Float;
  };

  type UserProfile = {
    name : Text;
    email : Text;
    role : Text;
  };

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  let turbines = Map.empty<Text, TurbineMetrics>();
  let maintenanceHistory = Map.empty<Text, List.List<MaintenanceAction>>();
  let fleetMetrics = Map.empty<Text, FleetMetrics>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  // ── User profile functions (required by frontend) ──────────────────────────

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can get their profile");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // ── Role management (admin only) ───────────────────────────────────────────

  public shared ({ caller }) func assignRole(user : Principal, role : AccessControl.UserRole) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can assign roles");
    };
    AccessControl.assignRole(accessControlState, caller, user, role);
  };

  // ── Turbine management ─────────────────────────────────────────────────────

  public shared ({ caller }) func initializeTurbine(id : Text) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admin privileges required");
    };
    let newTurbine : TurbineMetrics = {
      id;
      healthScore = 100.0;
      riskLevel = "low";
      failureProbability = 0.0;
      remainingUsefulLife = 365.0;
      sensorReadings = [];
      shapContributions = [];
      maintenanceEvents = [];
    };
    turbines.add(id, newTurbine);
    let emptyList = List.empty<MaintenanceAction>();
    maintenanceHistory.add(id, emptyList);
    updateFleetMetrics();
  };

  public shared ({ caller }) func updateTurbineStatus(
    id : Text,
    healthScore : Float,
    riskLevel : Text,
    failureProbability : Float,
    remainingUsefulLife : Float,
    shapContributions : [Float],
  ) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admin privileges required to update turbine status");
    };
    switch (turbines.get(id)) {
      case (?turbine) {
        let updatedTurbine : TurbineMetrics = {
          id = turbine.id;
          healthScore;
          riskLevel;
          failureProbability;
          remainingUsefulLife;
          sensorReadings = turbine.sensorReadings;
          shapContributions;
          maintenanceEvents = turbine.maintenanceEvents;
        };
        turbines.add(id, updatedTurbine);
        updateFleetMetrics();
      };
      case (null) {
        Runtime.trap("Turbine not found");
      };
    };
  };

  // ── Query functions (public, no auth required) ─────────────────────────────

  public query func getTurbine(id : Text) : async TurbineMetrics {
    switch (turbines.get(id)) {
      case (?turbine) { turbine };
      case (null) { Runtime.trap("Turbine not found") };
    };
  };

  public query func getAllTurbines() : async [TurbineMetrics] {
    turbines.values().toArray();
  };

  public query func getFleetMetrics() : async FleetMetrics {
    if (turbines.values().toArray().size() == 0) {
      Runtime.trap("No turbines found");
    };
    computeFleetMetrics();
  };

  public query func getMaintenanceHistory(id : Text) : async [MaintenanceAction] {
    switch (maintenanceHistory.get(id)) {
      case (?history) { history.toArray() };
      case (null) { [] };
    };
  };

  // ── Update functions (user role required) ──────────────────────────────────

  public shared ({ caller }) func addSensorReading(id : Text, reading : SensorReading) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add sensor readings");
    };
    switch (turbines.get(id)) {
      case (?turbine) {
        let updatedReadings = turbine.sensorReadings.concat([reading]);
        let updatedTurbine : TurbineMetrics = {
          id = turbine.id;
          healthScore = turbine.healthScore;
          riskLevel = turbine.riskLevel;
          failureProbability = turbine.failureProbability;
          remainingUsefulLife = turbine.remainingUsefulLife;
          sensorReadings = updatedReadings;
          shapContributions = turbine.shapContributions;
          maintenanceEvents = turbine.maintenanceEvents;
        };
        turbines.add(id, updatedTurbine);
        checkForAnomalies(updatedTurbine, reading);
      };
      case (null) {
        Runtime.trap("Turbine not found");
      };
    };
  };

  public shared ({ caller }) func logMaintenanceAction(id : Text, action : MaintenanceAction) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can log maintenance actions");
    };
    switch (maintenanceHistory.get(id)) {
      case (?existingHistory) {
        let newHistory = List.fromArray<MaintenanceAction>([action]);
        maintenanceHistory.add(id, newHistory);
      };
      case (null) {
        let newHistory = List.fromArray<MaintenanceAction>([action]);
        maintenanceHistory.add(id, newHistory);
      };
    };
    switch (turbines.get(id)) {
      case (?turbine) {
        let updatedEvents = turbine.maintenanceEvents.concat([action]);
        let updatedTurbine : TurbineMetrics = {
          id = turbine.id;
          healthScore = turbine.healthScore;
          riskLevel = turbine.riskLevel;
          failureProbability = turbine.failureProbability;
          remainingUsefulLife = turbine.remainingUsefulLife;
          sensorReadings = turbine.sensorReadings;
          shapContributions = turbine.shapContributions;
          maintenanceEvents = updatedEvents;
        };
        turbines.add(id, updatedTurbine);
        updateFleetMetrics();
      };
      case (null) {
        Runtime.trap("Turbine not found");
      };
    };
  };

  // ── Internal helpers ───────────────────────────────────────────────────────

  func computeFleetMetrics() : FleetMetrics {
    var totalSavings : Float = 0.0;
    var costAvoidance : Float = 0.0;
    var falseAlarmCosts : Float = 0.0;
    var roi : Float = 0.0;

    for (turbine in turbines.values()) {
      for (event in turbine.maintenanceEvents.values()) {
        switch (event.action) {
          case ("cost_saving") { totalSavings += event.cost };
          case ("avoidance") { costAvoidance += event.cost };
          case ("false_alarm") { falseAlarmCosts += event.cost };
          case (_) {};
        };
      };
    };

    if (totalSavings + costAvoidance > 0.0 and falseAlarmCosts > 0.0) {
      roi := (totalSavings + costAvoidance) / falseAlarmCosts;
    };

    {
      totalSavings;
      costAvoidance;
      falseAlarmCosts;
      roi;
      confusionMatrix = {
        truePositive = 0;
        falsePositive = 0;
        trueNegative = 0;
        falseNegative = 0;
      };
      rocAuc = 0.0;
      prAuc = 0.0;
    };
  };

  func updateFleetMetrics() {
    let metrics = computeFleetMetrics();
    fleetMetrics.add("fleet", metrics);
  };

  func checkForAnomalies(_turbine : TurbineMetrics, _reading : SensorReading) {};
};
