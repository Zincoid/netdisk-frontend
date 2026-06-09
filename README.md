# NetDisk 网盘前端

NetDisk 的文件管理界面，基于 **Vue 3、Vue Router 和 Element Plus**。页面支持注册登录、目录浏览、文件搜索以及上传和下载。

[后端仓库](https://github.com/Zincoid/netdisk-backend) · [路由](src/router/index.js) · [开发配置](vue.config.js)

## 本地启动

准备 Node.js 和 npm，先初始化数据库并启动后端。后端默认运行于 `http://localhost:8080/`。配置步骤见[后端 README](https://github.com/Zincoid/netdisk-backend#本地启动)。

在前端项目根目录执行以下命令。

```sh
npm ci
npm run serve
```

打开终端显示的地址，默认是 [http://localhost:7000](http://localhost:7000)。注册并登录后进入文件管理页面。上传一个测试文件，再搜索和下载它，可以验证前后端连通。

## 后端地址

默认后端地址为 `http://localhost:8080/`。如需使用其他地址，在前端根目录创建 `.env.local`，按实际地址填写，再重启开发服务。

```dotenv
VUE_APP_API_BASE_URL=http://localhost:8081/
```

Vue CLI 会在启动和构建时读取该变量。修改生产环境的 API 地址后，需要重新构建前端。

## 构建

```sh
npm run build
```

构建产物位于 `dist/`。部署时由静态服务器提供这些文件，并确保浏览器可以访问配置的 API 地址。
