const config = {
    get() {
        return {
            url : process.env.VUE_APP_BASE_API_URL + process.env.VUE_APP_BASE_API + '/',
            name: process.env.VUE_APP_BASE_API,
            // 退出到首页链接
            indexUrl: 'http://localhost:8080/cl8811483/front/index.html'
        }
    },
    getProjectName(){
        return {
            projectName: "雅妮电影票购买系统"
        } 
    }
}
export default config
