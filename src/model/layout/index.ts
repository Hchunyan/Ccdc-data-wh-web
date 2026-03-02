/**
 * 菜单出参item
 */
 export interface IMenuItem{
  name: string;
  icon: string;
  id: string;
  componentName: string;
  url: string;
  menuVOS?: Array<IMenuItem>;
  buttonVOS?:Array<IMenuItem>;
  children?: Array<IMenuItem>,
  type?: 'group',
}
/**
 * 菜单树Array
 */
export interface IMenuArray extends Array<IMenuItem> {}

