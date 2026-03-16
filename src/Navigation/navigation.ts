import { StackActions, CommonActions, NavigationAction, createNavigationContainerRef } from "@react-navigation/native";
import type { ParamListBase, RouteProp } from "@react-navigation/native";

export const navigationRef = createNavigationContainerRef<ParamListBase>();

const dispatch = (action: NavigationAction) => {
  navigationRef.current?.dispatch(action);
};

export const navigate = (screenName: string, params: Record<string, unknown> = {}) => {
  dispatch(CommonActions.navigate({ name: screenName, params }));
};

export const resetAndNavigate = (index: number, screenName: string, params: Record<string, unknown> = {}) => {
  dispatch(
    CommonActions.reset({
      index,
      routes: [{ name: screenName, params }],
    }),
  );
};

export const goBack = () => {
  dispatch(CommonActions.goBack());
};