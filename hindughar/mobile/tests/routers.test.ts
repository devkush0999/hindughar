import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CommonActions, DrawerActions, DrawerRouter, StackRouter, TabRouter } from '@react-navigation/routers';

const options = (routeNames: string[]) => ({routeNames,routeParamList:{},routeGetIdList:{}});

test('opening the same public ID twice reuses its route and Back restores Main', () => {
  const router = StackRouter({initialRouteName:'Main'});
  const config = {...options(['Main','Event']),routeGetIdList:{
    Event:({params}: {params?: object | undefined}) =>
      params && 'publicId' in params ? String(params.publicId) : undefined,
  }};
  const initial = router.getInitialState(config);
  const action = CommonActions.navigate('Event',{publicId:'A100'});
  const detail = router.getStateForAction(initial,action,config);
  assert.ok(detail && detail.stale === false);
  const repeated = router.getStateForAction(detail,action,config);
  assert.ok(repeated && repeated.stale === false);
  assert.equal(repeated.routes.length,2);
  assert.equal(repeated.routes[1]?.key,detail.routes[1]?.key);
  const back = router.getStateForAction(repeated,CommonActions.goBack(),config);
  assert.ok(back && back.stale === false);
  assert.equal(back.routes[back.index]?.name,'Main');
});

test('drawer Back closes menu without replacing tabs', () => {
  const router = DrawerRouter({defaultStatus:'closed'});
  const config = options(['Tabs']);
  const initial = router.getInitialState(config);
  const menu = router.getStateForAction(initial,DrawerActions.openDrawer(),config);
  assert.ok(menu && menu.stale === false);
  assert.equal(menu.history.at(-1)?.type,'drawer');
  const back = router.getStateForAction(menu,CommonActions.goBack(),config);
  assert.ok(back && back.stale === false);
  assert.deepEqual(back.history,initial.history);
  assert.deepEqual(back.routes,initial.routes);
});

test('tabs preserve identity and use visit history', () => {
  const router = TabRouter({backBehavior:'history'});
  const config = options(['Home','Calendar','Saved','Profile']);
  const initial = router.getInitialState(config);
  const saved = router.getStateForAction(initial,CommonActions.navigate('Saved'),config);
  assert.ok(saved && saved.stale === false);
  const profile = router.getStateForAction(saved,CommonActions.navigate('Profile'),config);
  assert.ok(profile && profile.stale === false);
  const back = router.getStateForAction(profile,CommonActions.goBack(),config);
  assert.ok(back && back.stale === false);
  assert.equal(back.routes[back.index]?.name,'Saved');
  assert.equal(back.routes[back.index]?.key,saved.routes[saved.index]?.key);
});
