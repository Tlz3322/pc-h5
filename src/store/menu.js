const localData = localStorage.getItem('pz_v3pz')

const state = localData
  ? localData.menu
  : {
      isCollapse: false,
      selectMenu: [],
      routerList: [],
      menuActive: '1-1',
    }

const mutations = {
  collapseMenu(state) {
    state.isCollapse = !state.isCollapse
  },
  addMenu(state, payload) {
    if (state.selectMenu.findIndex((item) => item.path === payload.path) === -1) {
      state.selectMenu.push(payload)
    }
  },
  closeMenu(state, payload) {
    const index = state.selectMenu.findIndex((val) => val.name === payload.name)
    state.selectMenu.splice(index, 1)
  },
  dynamicMenu(state, payload) {
    const modules = import.meta.glob('../views/**/**/*.vue')
    function routerSet(router) {
      router.forEach((route) => {
        if (!route.children) {
          const url = `../views${route.meta.path}/index.vue`
          route.component = modules[url]
        } else {
          routerSet(route.children)
        }
      })
    }
    routerSet(payload)
    state.routerList = payload
  },
  updataMenuAcitve(state, payload) {
    state.menuActive = payload
  },
}

export default {
  state,
  mutations,
}
