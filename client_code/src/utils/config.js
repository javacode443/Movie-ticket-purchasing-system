const config = {
    get() {
        return {
            url : process.env.VUE_APP_BASE_API_URL + process.env.VUE_APP_BASE_API + '/',
            name: process.env.VUE_APP_BASE_API,
			menuList:[
				{
					name: '电影信息管理',
					icon: '${frontMenu.fontClass}',
					child:[
						{
							name:'电影信息',
							url:'/index/dianyingxinxiList'
						},
					]
				},
				{
					name: '电影资讯管理',
					icon: '${frontMenu.fontClass}',
					child:[
						{
							name:'电影资讯',
							url:'/index/newsList'
						},
					]
				},
				{
					name: '论坛交流',
					icon: '${frontMenu.fontClass}',
					child:[
						{
							name:'用户交流',
							url:'/index/forumList'
						},
					]
				},
				{
					name: '购物车管理',
					icon: '${frontMenu.fontClass}',
					child:[
						{
							name:'购物车',
							url:'/index/cartList'
						},
					]
				},
			]
        }
    },
    getProjectName(){
        return {
            projectName: "雅妮电影票购买系统"
        } 
    }
}
export default config
