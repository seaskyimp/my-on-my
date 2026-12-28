# my-on-my

一个零第三方依赖的 Node.js 命令行示例。输入姓名，程序会在终端打印一句中文问候语。

## 快速开始

安装 Node.js 24 和随附的 npm，克隆仓库后运行以下命令。

```sh
git clone https://github.com/seaskyimp/my-on-my.git
cd my-on-my
npm ci
npm start
```

默认输出为 `你好，世界！`。在 `--` 后面传入姓名即可更改问候对象。

```sh
npm start -- 小明
# 你好，小明！

npm start -- Ada Lovelace
# 你好，Ada Lovelace！
```

程序会去掉姓名两端的空白。如果输入只有空白，程序会使用默认问候语。

## 开发与测试

- [src/index.js](src/index.js) 是命令行入口，负责读取参数并输出问候语。
- [test/cli.test.js](test/cli.test.js) 使用 Node.js 内置测试框架启动程序，检查实际输出。
- [.github/workflows/ci.yml](.github/workflows/ci.yml) 定义 GitHub Actions 测试流程。

修改代码后，在项目根目录运行 `npm test`。新增测试可以放在 `test/` 目录下，以 `.test.js` 结尾。

每次创建或更新目标分支为 `main` 的 PR，以及向 `main` 推送提交时，GitHub Actions 都会在 Ubuntu 上使用 Node.js 24 依次运行 `npm ci` 和 `npm test`。可在 [Actions](https://github.com/seaskyimp/my-on-my/actions/workflows/ci.yml) 查看运行记录。
