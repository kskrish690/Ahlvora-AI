import { Routes } from '@angular/router';
import { HumanizerComponent } from './humanizer/humanizer';
import { About } from './about/about';
import { Features } from './features/features';
import { FaqComponent } from './faq/faq';
export const routes: Routes = [

{
  path:'',
  component:HumanizerComponent
},

{
  path:'about',
  component:About
}
,
{
 path:'faq',
 component:FaqComponent
},

{
 path:'features',
 component:Features
}

];