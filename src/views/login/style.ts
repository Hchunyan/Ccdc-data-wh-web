import styled from 'styled-components'
import bg from '../../assets/login/bg4.jpg';
export const LoginStyle = styled.div`
  width: 100%;
  height: 100%;
  overflow: hidden;
  .userGetcode{
    position: relative;
    width: 600px;
  }
  .countdownButton{
    font-family: "Microsoft YaHei", Arial;
    font-size: 14px;
    font-weight: normal;
    line-height: normal;
    letter-spacing: 0em;
    color: #0055FF !important;
    background: none !important;
    border: 0px !important;
    position: absolute;
    right: 70px;
    top: 0px;
    z-index: 99;
    cursor: pointer;
  }
  .login{
      width: 600px;
      height: 400px;
      margin: 0 auto;
      margin-top: 12%;
      box-sizing: border-box;
 .login-header {
      display: flex; /* 使用 Flexbox 布局 */
      align-items: center; /* 使图片和文字垂直居中对齐 */
      justify-content: center; /* 使内容水平居中对齐 */
      width: 80%; /* 容器的宽度 */
      margin: 0 auto 30px auto; /* 上下自动对齐，并设置底部间距 */
      font-size: 24px;
    h1{
      margin-left: 10px;
      margin-bottom: 0;
      padding-bottom: 0;
    }
}
.title {
    font-size: 12px;  /* 设置较大的字体 */
    color: #B0B0B0;  /* 设置浅灰色 */
    font-weight: bold;  /* 加粗字体 */
    text-align: center;  /* 居中对齐文字 */
    display: block;  /* 使其成为块级元素，确保居中有效 */
    margin: 20px auto;  /* 确保元素水平居中 */
    letter-spacing: 2px;  /* 适当增加字间距，让字体看起来更有广告感 */
    text-transform: uppercase;  /* 将文字变成大写字母 */
    
}

.login-header img {
    width: 80px; /* 设置图片宽度 */
  }
`