//1.创建路由
import { createRouter, createWebHashHistory } from "vue-router";

//3.引入要程现的组件
import Blog from "@/components/Blog.vue";
import Home from "@/components/Home.vue";
import D11042026 from "@/daily/D11042026.vue";

//2.创建路由器 ( routers是管理路由的，一个项目有一个 routers就可以了)
//里面要传入一个配置对象
let router = createRouter({
    history: createWebHashHistory(), //路由器的工作模式
    routes: [ //一个一个的路由规则
        // 注意：路由 path 里不要再写仓库名。
        // base: '/lyrachalet/' 已经由 vite 处理了「部署子路径」这件事；
        // hash 模式下仓库名出现在 # 之前（由 base 决定），# 之后才是路由 path。
        // 所以最终地址是 https://interaktor.github.io/lyrachalet/#/home
        {
            path: '/',
            redirect: '/home'
        },
        {
            path: '/home',
            component: Home
        },
        {
            //这里要写2个东西
            path: '/blog', //路径
            component: Blog//路径文件的名称
        },
        {
            path: '/D11042026',
            component: D11042026
        },
        {
            // 兜底：任何不匹配的 hash 都回到 home，避免白屏
            path: '/:pathMatch(.*)*',
            redirect: '/home'
        }

    ]
})

//4.需要把router暴露出去
export default router

//路由就是一种对应关系 key1-value1 key2-value2... 这里的key指的是路由器上的接口，value指的是和接口连接的设备