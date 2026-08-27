# 客户意见收集站

这是一个可以直接部署到 GitHub Pages 的静态网站。客户不需要注册或登录；表单通过 Web3Forms 提交，新的意见会直接发送到你的邮箱。

## 1. 连接你的收件箱

1. 打开 [Web3Forms](https://web3forms.com/)，使用接收意见的邮箱创建表单。
2. 在邮件中复制 Access Key。
3. 打开 `config.js`，把 `WEB3FORMS_ACCESS_KEY` 替换成上一步的 Access Key。
4. 还可以在同一文件中修改网站名称 `SITE_NAME` 和开场说明 `SITE_SUBTITLE`。

Web3Forms 免费层目前包含每月 250 条提交。日常无需打开后台，每条意见都会直接发送到你的邮箱。

## 2. 发布到 GitHub Pages

1. 在 GitHub 新建一个公开仓库，例如 `feedback`。
2. 把本文件夹里的全部文件上传到仓库根目录并提交。
3. 进入仓库的 **Settings → Pages**。
4. 在 **Build and deployment** 中选择 **Deploy from a branch**。
5. Branch 选择 `main`，目录选择 `/ (root)`，然后保存。
6. 等待一两分钟，页面会显示访问地址，通常是 `https://你的用户名.github.io/feedback/`。

之后把这个地址发给客户即可。客户只会看到意见页面，不需要 GitHub 账号。

## 3. 发布前自测

- 用手机和电脑各打开一次。
- 先提交一条测试意见，确认邮箱能收到通知。
- 不填写邮箱提交一次，确认匿名流程正常。
- 把测试链接发给一位同事，确认外网可以访问。

## 文件说明

- `index.html`：页面内容和表单字段。
- `styles.css`：页面视觉与响应式样式。
- `app.js`：验证、提交、成功和错误状态。
- `config.js`：唯一需要配置的文件。
- `favicon.svg`：浏览器标签页图标。
- `.nojekyll`：让 GitHub Pages 原样发布静态文件。

