import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { TurbineMetrics, FleetMetrics } from '../backend';
import { MOCK_TURBINES, MOCK_FLEET_METRICS } from '../lib/mockData';

export function useGetAllTurbines() {
  const { actor, isFetching } = useActor();

  return useQuery<TurbineMetrics[]>({
    queryKey: ['turbines'],
    queryFn: async () => {
      if (!actor) return MOCK_TURBINES;
      try {
        const result = await actor.getAllTurbines();
        return result.length > 0 ? result : MOCK_TURBINES;
      } catch {
        return MOCK_TURBINES;
      }
    },
    enabled: !isFetching,
    staleTime: 30000,
  });
}

export function useGetTurbine(id: string) {
  const { actor, isFetching } = useActor();

  return useQuery<TurbineMetrics>({
    queryKey: ['turbine', id],
    queryFn: async () => {
      if (!actor) {
        const t = MOCK_TURBINES.find(t => t.id === id);
        return t || MOCK_TURBINES[0];
      }
      try {
        return await actor.getTurbine(id);
      } catch {
        const t = MOCK_TURBINES.find(t => t.id === id);
        return t || MOCK_TURBINES[0];
      }
    },
    enabled: !isFetching && !!id,
    staleTime: 30000,
  });
}

export function useGetFleetMetrics() {
  const { actor, isFetching } = useActor();

  return useQuery<FleetMetrics>({
    queryKey: ['fleetMetrics'],
    queryFn: async () => {
      if (!actor) return MOCK_FLEET_METRICS;
      try {
        return await actor.getFleetMetrics();
      } catch {
        return MOCK_FLEET_METRICS;
      }
    },
    enabled: !isFetching,
    staleTime: 30000,
  });
}

export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}
