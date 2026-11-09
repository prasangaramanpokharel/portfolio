import { Illustration, type IllustrationProps } from "@/components/liniqo/illustration"

const art = `<g fill="none" stroke-linejoin="round" stroke-linecap="round"><path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.1" data-role="decor" d="M367.4,40.6 L312.6,72.3"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.1" data-role="decor" d="M312.6,72.3 L257.7,104.0 M312.6,72.3 L367.4,104.0"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.1" data-role="decor" d="M257.7,104.0 L202.9,135.6 M1464.3,737.3 L1409.5,768.9 M1409.5,705.6 L1464.3,737.3 M-455.2,515.6 L-400.3,547.3"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.1" data-role="decor" d="M202.9,135.6 L148.0,167.3 M367.4,104.0 L312.6,135.6 M477.1,104.0 L422.3,135.6 M1409.5,768.9 L1354.6,800.6 M477.1,104.0 L531.9,135.6 M367.4,104.0 L422.3,135.6 M641.6,1148.9 L696.5,1180.6"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.2" data-role="decor" d="M148.0,167.3 L93.2,198.9 M312.6,135.6 L257.7,167.3 M1409.5,642.3 L1354.6,673.9 M1409.5,705.6 L1354.6,737.3 M1354.6,800.6 L1299.8,832.3 M806.2,1117.2 L751.3,1148.9 M1354.6,610.6 L1409.5,642.3 M1354.6,673.9 L1409.5,705.6 M-400.3,547.3 L-345.5,578.9"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.2" data-role="decor" d="M93.2,198.9 L38.3,230.6 M-235.8,388.9 L-290.6,420.6 M-345.5,578.9 L-400.3,610.6 M696.5,1117.2 L641.6,1148.9 M312.6,135.6 L367.4,167.3 M148.0,167.3 L202.9,198.9 M-345.5,452.3 L-290.6,483.9 M696.5,1117.2 L751.3,1148.9 M-400.3,610.6 L-345.5,642.3"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.2" data-role="decor" d="M38.3,230.6 L-16.4,262.3 M-16.4,262.3 L-71.3,293.9 M-71.3,293.9 L-126.1,325.6 M-126.1,325.6 L-181.0,357.3 M257.7,167.3 L202.9,198.9 M915.9,1053.9 L861.0,1085.6 M1299.8,578.9 L1354.6,610.6 M1299.8,705.6 L1354.6,737.3 M93.2,198.9 L148.0,230.6 M-290.6,420.6 L-235.8,452.3 M751.3,1085.6 L806.2,1117.2 M-345.5,515.6 L-290.6,547.3 M477.1,1117.2 L531.9,1148.9"/>



<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.2" data-role="decor" d="M-181.0,357.3 L-235.8,388.9 M-290.6,483.9 L-345.5,515.6 M422.3,135.6 L367.4,167.3 M531.9,135.6 L477.1,167.3 M586.8,1117.2 L531.9,1148.9 M1354.6,737.3 L1299.8,768.9 M1299.8,832.3 L1244.9,863.9 M861.0,1085.6 L806.2,1117.2 M531.9,135.6 L586.8,167.3 M422.3,135.6 L477.1,167.3 M1299.8,768.9 L1354.6,800.6 M586.8,1117.2 L641.6,1148.9"/>

<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.1" data-role="decor" d="M-290.6,420.6 L-345.5,452.3 M-345.5,515.6 L-400.3,547.3 M641.6,1148.9 L586.8,1180.6 M1354.6,737.3 L1409.5,768.9 M202.9,135.6 L257.7,167.3 M-400.3,483.9 L-345.5,515.6 M531.9,1148.9 L586.8,1180.6"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.1" data-role="decor" d="M-345.5,452.3 L-400.3,483.9 M-400.3,547.3 L-455.2,578.9 M1464.3,673.9 L1409.5,705.6 M751.3,1148.9 L696.5,1180.6 M1409.5,642.3 L1464.3,673.9 M257.7,104.0 L312.6,135.6 M-455.2,578.9 L-400.3,610.6"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.1" data-role="decor" d="M-400.3,483.9 L-455.2,515.6 M422.3,72.3 L367.4,104.0 M696.5,1180.6 L641.6,1212.2 M422.3,72.3 L477.1,104.0 M586.8,1180.6 L641.6,1212.2"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.1" data-role="decor" d="M-455.2,515.6 L-510.0,547.3 M1519.2,705.6 L1464.3,737.3 M1464.3,673.9 L1519.2,705.6 M-510.0,547.3 L-455.2,578.9"/>




<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.2" data-role="decor" d="M202.9,198.9 L148.0,230.6 M367.4,167.3 L312.6,198.9 M586.8,167.3 L531.9,198.9 M1299.8,768.9 L1244.9,800.6 M1190.1,895.6 L1135.3,927.2 M970.7,1022.2 L915.9,1053.9 M586.8,167.3 L641.6,198.9 M367.4,167.3 L422.3,198.9 M38.3,230.6 L93.2,262.3 M-181.0,357.3 L-126.1,388.9 M806.2,1053.9 L861.0,1085.6 M-290.6,483.9 L-235.8,515.6 M641.6,1085.6 L696.5,1117.2"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.2" data-role="decor" d="M148.0,230.6 L93.2,262.3 M-181.0,420.6 L-235.8,452.3 M-235.8,515.6 L-290.6,547.3 M477.1,167.3 L422.3,198.9 M531.9,1085.6 L477.1,1117.2 M641.6,1085.6 L586.8,1117.2 M1135.3,927.2 L1080.4,958.9 M1080.4,958.9 L1025.6,990.6 M1025.6,990.6 L970.7,1022.2 M477.1,167.3 L531.9,198.9 M1244.9,737.3 L1299.8,768.9 M202.9,198.9 L257.7,230.6 M1190.1,832.3 L1244.9,863.9 M-16.4,262.3 L38.3,293.9 M-71.3,293.9 L-16.4,325.6 M-126.1,325.6 L-71.3,357.3 M531.9,1085.6 L586.8,1117.2 M422.3,1085.6 L477.1,1117.2"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.2" data-role="decor" d="M93.2,262.3 L38.3,293.9 M38.3,293.9 L-16.4,325.6 M-71.3,357.3 L-126.1,388.9 M-235.8,578.9 L-290.6,610.6 M-235.8,642.3 L-290.6,673.9 M861.0,1022.2 L806.2,1053.9 M641.6,198.9 L696.5,230.6 M312.6,198.9 L367.4,230.6 M148.0,230.6 L202.9,262.3 M1080.4,895.6 L1135.3,927.2 M915.9,990.6 L970.7,1022.2 M-235.8,452.3 L-181.0,483.9 M696.5,1053.9 L751.3,1085.6 M-290.6,610.6 L-235.8,642.3 M-290.6,673.9 L-235.8,705.6"/>

<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.2" data-role="decor" d="M-16.4,325.6 L-71.3,357.3 M-181.0,483.9 L-235.8,515.6 M422.3,198.9 L367.4,230.6 M531.9,198.9 L477.1,230.6 M641.6,198.9 L586.8,230.6 M696.5,1053.9 L641.6,1085.6 M1190.1,832.3 L1135.3,863.9 M1190.1,515.6 L1244.9,547.3 M531.9,198.9 L586.8,230.6 M422.3,198.9 L477.1,230.6 M1190.1,768.9 L1244.9,800.6 M1025.6,927.2 L1080.4,958.9 M970.7,958.9 L1025.6,990.6 M-181.0,420.6 L-126.1,452.3 M586.8,1053.9 L641.6,1085.6"/>

<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.2" data-role="decor" d="M-126.1,388.9 L-181.0,420.6 M312.6,198.9 L257.7,230.6 M1299.8,578.9 L1244.9,610.6 M1299.8,642.3 L1244.9,673.9 M1299.8,705.6 L1244.9,737.3 M1244.9,800.6 L1190.1,832.3 M806.2,1053.9 L751.3,1085.6 M1244.9,547.3 L1299.8,578.9 M1244.9,610.6 L1299.8,642.3 M1244.9,673.9 L1299.8,705.6 M1135.3,863.9 L1190.1,895.6 M861.0,1022.2 L915.9,1053.9 M-290.6,547.3 L-235.8,578.9"/>

<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.2" data-role="decor" d="M-235.8,452.3 L-290.6,483.9 M-290.6,547.3 L-345.5,578.9 M-290.6,610.6 L-345.5,642.3 M1354.6,610.6 L1299.8,642.3 M1354.6,673.9 L1299.8,705.6 M751.3,1085.6 L696.5,1117.2 M1244.9,863.9 L1190.1,895.6 M1299.8,642.3 L1354.6,673.9 M257.7,167.3 L312.6,198.9 M1244.9,800.6 L1299.8,832.3 M-235.8,388.9 L-181.0,420.6 M-345.5,578.9 L-290.6,610.6 M-345.5,642.3 L-290.6,673.9"/>







<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.3" data-role="decor" d="M257.7,230.6 L202.9,262.3 M1244.9,547.3 L1190.1,578.9 M477.1,1053.9 L422.3,1085.6 M586.8,1053.9 L531.9,1085.6 M1244.9,737.3 L1190.1,768.9 M1135.3,863.9 L1080.4,895.6 M915.9,990.6 L861.0,1022.2 M1190.1,705.6 L1244.9,737.3 M93.2,262.3 L148.0,293.9 M751.3,1022.2 L806.2,1053.9 M-235.8,515.6 L-181.0,547.3 M477.1,1053.9 L531.9,1085.6 M367.4,1053.9 L422.3,1085.6"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.3" data-role="decor" d="M202.9,262.3 L148.0,293.9 M367.4,230.6 L312.6,262.3 M-181.0,610.6 L-235.8,642.3 M-181.0,673.9 L-235.8,705.6 M696.5,230.6 L641.6,262.3 M1190.1,768.9 L1135.3,800.6 M1135.3,483.9 L1190.1,515.6 M1080.4,832.3 L1135.3,863.9 M806.2,990.6 L861.0,1022.2 M641.6,1022.2 L696.5,1053.9 M-235.8,578.9 L-181.0,610.6 M-235.8,642.3 L-181.0,673.9"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.3" data-role="decor" d="M148.0,293.9 L93.2,325.6 M-71.3,420.6 L-126.1,452.3 M477.1,230.6 L422.3,262.3 M586.8,230.6 L531.9,262.3 M1190.1,515.6 L1135.3,547.3 M422.3,1022.2 L367.4,1053.9 M641.6,1022.2 L586.8,1053.9 M751.3,262.3 L806.2,293.9 M586.8,230.6 L641.6,262.3 M477.1,230.6 L531.9,262.3 M367.4,230.6 L422.3,262.3 M1135.3,737.3 L1190.1,768.9 M202.9,262.3 L257.7,293.9 M861.0,958.9 L915.9,990.6 M-181.0,483.9 L-126.1,515.6 M312.6,1022.2 L367.4,1053.9"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.3" data-role="decor" d="M93.2,325.6 L38.3,357.3 M38.3,357.3 L-16.4,388.9 M-16.4,388.9 L-71.3,420.6 M-126.1,515.6 L-181.0,547.3 M531.9,1022.2 L477.1,1053.9 M1190.1,705.6 L1135.3,737.3 M1135.3,800.6 L1080.4,832.3 M806.2,990.6 L751.3,1022.2 M1080.4,452.3 L1135.3,483.9 M1135.3,547.3 L1190.1,578.9 M1025.6,863.9 L1080.4,895.6 M970.7,895.6 L1025.6,927.2 M915.9,927.2 L970.7,958.9 M531.9,1022.2 L586.8,1053.9 M422.3,1022.2 L477.1,1053.9 M-181.0,737.3 L-126.1,768.9"/>



<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.3" data-role="decor" d="M-126.1,452.3 L-181.0,483.9 M-181.0,547.3 L-235.8,578.9 M1244.9,610.6 L1190.1,642.3 M1244.9,673.9 L1190.1,705.6 M751.3,1022.2 L696.5,1053.9 M1080.4,895.6 L1025.6,927.2 M1025.6,927.2 L970.7,958.9 M970.7,958.9 L915.9,990.6 M696.5,230.6 L751.3,262.3 M1190.1,578.9 L1244.9,610.6 M1190.1,642.3 L1244.9,673.9 M257.7,230.6 L312.6,262.3 M1135.3,800.6 L1190.1,832.3 M38.3,293.9 L93.2,325.6 M-16.4,325.6 L38.3,357.3 M-71.3,357.3 L-16.4,388.9 M-126.1,388.9 L-71.3,420.6 M-235.8,705.6 L-181.0,737.3"/>








<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.3" data-role="decor" d="M312.6,262.3 L257.7,293.9 M-126.1,705.6 L-181.0,737.3 M751.3,262.3 L696.5,293.9 M1190.1,578.9 L1135.3,610.6 M1190.1,642.3 L1135.3,673.9 M861.0,958.9 L806.2,990.6 M806.2,293.9 L861.0,325.6 M1025.6,420.6 L1080.4,452.3 M1135.3,610.6 L1190.1,642.3 M1135.3,673.9 L1190.1,705.6 M148.0,293.9 L202.9,325.6 M-126.1,452.3 L-71.3,483.9 M696.5,990.6 L751.3,1022.2 M-181.0,547.3 L-126.1,578.9 M257.7,990.6 L312.6,1022.2"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.3" data-role="decor" d="M257.7,293.9 L202.9,325.6 M422.3,262.3 L367.4,293.9 M531.9,262.3 L477.1,293.9 M641.6,262.3 L586.8,293.9 M806.2,293.9 L751.3,325.6 M367.4,990.6 L312.6,1022.2 M1135.3,737.3 L1080.4,768.9 M1025.6,863.9 L970.7,895.6 M970.7,895.6 L915.9,927.2 M915.9,927.2 L861.0,958.9 M1080.4,515.6 L1135.3,547.3 M531.9,262.3 L586.8,293.9 M422.3,262.3 L477.1,293.9 M38.3,357.3 L93.2,388.9 M-16.4,388.9 L38.3,420.6 M751.3,958.9 L806.2,990.6 M586.8,990.6 L641.6,1022.2 M367.4,990.6 L422.3,1022.2 M-126.1,768.9 L-71.3,800.6"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.3" data-role="decor" d="M202.9,325.6 L148.0,357.3 M38.3,420.6 L-16.4,452.3 M-71.3,547.3 L-126.1,578.9 M915.9,357.3 L861.0,388.9 M970.7,388.9 L915.9,420.6 M1025.6,420.6 L970.7,452.3 M312.6,958.9 L257.7,990.6 M1135.3,610.6 L1080.4,642.3 M1135.3,673.9 L1080.4,705.6 M751.3,958.9 L696.5,990.6 M1025.6,483.9 L1080.4,515.6 M1080.4,578.9 L1135.3,610.6 M1080.4,642.3 L1135.3,673.9 M257.7,293.9 L312.6,325.6 M970.7,832.3 L1025.6,863.9 M806.2,927.2 L861.0,958.9 M-126.1,705.6 L-71.3,737.3 M148.0,927.2 L202.9,958.9"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.4" data-role="decor" d="M148.0,357.3 L93.2,388.9 M93.2,388.9 L38.3,420.6 M367.4,293.9 L312.6,325.6 M-71.3,610.6 L-126.1,642.3 M-71.3,673.9 L-126.1,705.6 M696.5,293.9 L641.6,325.6 M-16.4,768.9 L-71.3,800.6 M1080.4,768.9 L1025.6,800.6 M751.3,325.6 L806.2,357.3 M915.9,863.9 L970.7,895.6 M861.0,895.6 L915.9,927.2 M-71.3,483.9 L-16.4,515.6 M641.6,958.9 L696.5,990.6 M-126.1,578.9 L-71.3,610.6 M-126.1,642.3 L-71.3,673.9 M312.6,958.9 L367.4,990.6 M-16.4,832.3 L38.3,863.9 M38.3,863.9 L93.2,895.6 M93.2,895.6 L148.0,927.2"/>


<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.3" data-role="decor" d="M-16.4,452.3 L-71.3,483.9 M-71.3,737.3 L-126.1,768.9 M861.0,325.6 L806.2,357.3 M1080.4,452.3 L1025.6,483.9 M1135.3,547.3 L1080.4,578.9 M477.1,990.6 L422.3,1022.2 M586.8,990.6 L531.9,1022.2 M696.5,293.9 L751.3,325.6 M1080.4,705.6 L1135.3,737.3 M1025.6,800.6 L1080.4,832.3 M-126.1,515.6 L-71.3,547.3 M477.1,990.6 L531.9,1022.2 M-71.3,800.6 L-16.4,832.3 M202.9,958.9 L257.7,990.6"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.3" data-role="decor" d="M-71.3,483.9 L-126.1,515.6 M-126.1,578.9 L-181.0,610.6 M-126.1,642.3 L-181.0,673.9 M1135.3,483.9 L1080.4,515.6 M696.5,990.6 L641.6,1022.2 M1080.4,832.3 L1025.6,863.9 M861.0,325.6 L915.9,357.3 M915.9,357.3 L970.7,388.9 M970.7,388.9 L1025.6,420.6 M641.6,262.3 L696.5,293.9 M312.6,262.3 L367.4,293.9 M1080.4,768.9 L1135.3,800.6 M93.2,325.6 L148.0,357.3 M-71.3,420.6 L-16.4,452.3 M-181.0,610.6 L-126.1,642.3 M-181.0,673.9 L-126.1,705.6"/>









<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.4" data-role="decor" d="M312.6,325.6 L257.7,357.3 M-16.4,515.6 L-71.3,547.3 M751.3,325.6 L696.5,357.3 M38.3,800.6 L-16.4,832.3 M531.9,958.9 L477.1,990.6 M1080.4,705.6 L1025.6,737.3 M861.0,895.6 L806.2,927.2 M806.2,357.3 L861.0,388.9 M861.0,388.9 L915.9,420.6 M915.9,420.6 L970.7,452.3 M1025.6,547.3 L1080.4,578.9 M148.0,357.3 L202.9,388.9 M-16.4,452.3 L38.3,483.9 M531.9,958.9 L586.8,990.6 M422.3,958.9 L477.1,990.6 M-71.3,737.3 L-16.4,768.9"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.4" data-role="decor" d="M257.7,357.3 L202.9,388.9 M38.3,483.9 L-16.4,515.6 M-16.4,578.9 L-71.3,610.6 M-16.4,642.3 L-71.3,673.9 M806.2,357.3 L751.3,388.9 M367.4,927.2 L312.6,958.9 M696.5,927.2 L641.6,958.9 M641.6,325.6 L696.5,357.3 M312.6,325.6 L367.4,357.3 M-71.3,610.6 L-16.4,642.3 M-71.3,673.9 L-16.4,705.6 M-16.4,768.9 L38.3,800.6"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.4" data-role="decor" d="M202.9,388.9 L148.0,420.6 M93.2,452.3 L38.3,483.9 M422.3,325.6 L367.4,357.3 M641.6,325.6 L586.8,357.3 M861.0,388.9 L806.2,420.6 M915.9,420.6 L861.0,452.3 M970.7,452.3 L915.9,483.9 M1025.6,737.3 L970.7,768.9 M970.7,515.6 L1025.6,547.3 M531.9,325.6 L586.8,357.3 M422.3,325.6 L477.1,357.3 M915.9,800.6 L970.7,832.3 M751.3,895.6 L806.2,927.2 M586.8,927.2 L641.6,958.9 M202.9,895.6 L257.7,927.2"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.4" data-role="decor" d="M148.0,420.6 L93.2,452.3 M531.9,325.6 L477.1,357.3 M38.3,737.3 L-16.4,768.9 M1025.6,547.3 L970.7,578.9 M477.1,927.2 L422.3,958.9 M586.8,927.2 L531.9,958.9 M696.5,357.3 L751.3,388.9 M970.7,705.6 L1025.6,737.3 M257.7,357.3 L312.6,388.9 M861.0,832.3 L915.9,863.9 M806.2,863.9 L861.0,895.6 M-16.4,515.6 L38.3,547.3 M477.1,927.2 L531.9,958.9 M367.4,927.2 L422.3,958.9 M38.3,800.6 L93.2,832.3 M93.2,832.3 L148.0,863.9 M148.0,863.9 L202.9,895.6"/>










<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.4" data-role="decor" d="M477.1,293.9 L422.3,325.6 M586.8,293.9 L531.9,325.6 M257.7,927.2 L202.9,958.9 M1080.4,515.6 L1025.6,547.3 M422.3,958.9 L367.4,990.6 M641.6,958.9 L586.8,990.6 M1025.6,800.6 L970.7,832.3 M806.2,927.2 L751.3,958.9 M970.7,452.3 L1025.6,483.9 M586.8,293.9 L641.6,325.6 M477.1,293.9 L531.9,325.6 M367.4,293.9 L422.3,325.6 M1025.6,737.3 L1080.4,768.9 M202.9,325.6 L257.7,357.3"/>

<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.4" data-role="decor" d="M367.4,357.3 L312.6,388.9 M38.3,610.6 L-16.4,642.3 M38.3,673.9 L-16.4,705.6 M696.5,357.3 L641.6,388.9 M93.2,768.9 L38.3,800.6 M1025.6,610.6 L970.7,642.3 M915.9,800.6 L861.0,832.3 M806.2,863.9 L751.3,895.6 M751.3,388.9 L806.2,420.6 M806.2,420.6 L861.0,452.3 M861.0,452.3 L915.9,483.9 M970.7,642.3 L1025.6,673.9 M202.9,388.9 L257.7,420.6 M641.6,895.6 L696.5,927.2 M-16.4,578.9 L38.3,610.6 M-16.4,642.3 L38.3,673.9"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.5" data-role="decor" d="M312.6,388.9 L257.7,420.6 M477.1,357.3 L422.3,388.9 M586.8,357.3 L531.9,388.9 M751.3,388.9 L696.5,420.6 M422.3,895.6 L367.4,927.2 M641.6,895.6 L586.8,927.2 M915.9,547.3 L970.7,578.9 M477.1,357.3 L531.9,388.9 M696.5,863.9 L751.3,895.6 M531.9,895.6 L586.8,927.2 M422.3,895.6 L477.1,927.2 M38.3,737.3 L93.2,768.9"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.5" data-role="decor" d="M257.7,420.6 L202.9,452.3 M202.9,452.3 L148.0,483.9 M93.2,578.9 L38.3,610.6 M970.7,642.3 L915.9,673.9 M696.5,863.9 L641.6,895.6 M641.6,388.9 L696.5,420.6 M915.9,610.6 L970.7,642.3 M915.9,673.9 L970.7,705.6 M312.6,388.9 L367.4,420.6 M806.2,800.6 L861.0,832.3 M751.3,832.3 L806.2,863.9 M38.3,673.9 L93.2,705.6 M93.2,768.9 L148.0,800.6 M148.0,800.6 L202.9,832.3 M202.9,832.3 L257.7,863.9"/>

<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.5" data-role="decor" d="M148.0,483.9 L93.2,515.6 M93.2,705.6 L38.3,737.3 M806.2,420.6 L751.3,452.3 M861.0,452.3 L806.2,483.9 M915.9,483.9 L861.0,515.6 M970.7,578.9 L915.9,610.6 M531.9,895.6 L477.1,927.2 M970.7,705.6 L915.9,737.3 M861.0,768.9 L915.9,800.6 M38.3,547.3 L93.2,578.9 M257.7,863.9 L312.6,895.6"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.4" data-role="decor" d="M93.2,515.6 L38.3,547.3 M148.0,800.6 L93.2,832.3 M202.9,832.3 L148.0,863.9 M257.7,863.9 L202.9,895.6 M970.7,515.6 L915.9,547.3 M861.0,832.3 L806.2,863.9 M586.8,357.3 L641.6,388.9 M367.4,357.3 L422.3,388.9 M915.9,737.3 L970.7,768.9 M148.0,420.6 L202.9,452.3 M93.2,452.3 L148.0,483.9 M312.6,895.6 L367.4,927.2"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.4" data-role="decor" d="M38.3,547.3 L-16.4,578.9 M312.6,895.6 L257.7,927.2 M1025.6,673.9 L970.7,705.6 M970.7,768.9 L915.9,800.6 M751.3,895.6 L696.5,927.2 M915.9,483.9 L970.7,515.6 M970.7,578.9 L1025.6,610.6 M38.3,483.9 L93.2,515.6 M-16.4,705.6 L38.3,737.3"/>









<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.5" data-role="decor" d="M422.3,388.9 L367.4,420.6 M93.2,642.3 L38.3,673.9 M641.6,388.9 L586.8,420.6 M367.4,863.9 L312.6,895.6 M915.9,737.3 L861.0,768.9 M861.0,515.6 L915.9,547.3 M93.2,515.6 L148.0,547.3 M38.3,610.6 L93.2,642.3"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.5" data-role="decor" d="M367.4,420.6 L312.6,452.3 M696.5,420.6 L641.6,452.3 M915.9,610.6 L861.0,642.3 M915.9,673.9 L861.0,705.6 M861.0,578.9 L915.9,610.6 M861.0,642.3 L915.9,673.9 M641.6,832.3 L696.5,863.9 M93.2,578.9 L148.0,610.6"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.5" data-role="decor" d="M312.6,452.3 L257.7,483.9 M257.7,483.9 L202.9,515.6 M477.1,420.6 L422.3,452.3 M586.8,420.6 L531.9,452.3 M806.2,483.9 L751.3,515.6 M422.3,832.3 L367.4,863.9 M641.6,832.3 L586.8,863.9 M367.4,420.6 L422.3,452.3 M751.3,768.9 L806.2,800.6 M696.5,800.6 L751.3,832.3 M148.0,737.3 L202.9,768.9 M257.7,800.6 L312.6,832.3"/>

<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.5" data-role="decor" d="M202.9,515.6 L148.0,547.3 M148.0,610.6 L93.2,642.3 M148.0,673.9 L93.2,705.6 M751.3,452.3 L696.5,483.9 M861.0,515.6 L806.2,547.3 M586.8,420.6 L641.6,452.3 M806.2,737.3 L861.0,768.9 M93.2,642.3 L148.0,673.9 M312.6,832.3 L367.4,863.9"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.5" data-role="decor" d="M148.0,547.3 L93.2,578.9 M202.9,768.9 L148.0,800.6 M257.7,800.6 L202.9,832.3 M312.6,832.3 L257.7,863.9 M477.1,863.9 L422.3,895.6 M586.8,863.9 L531.9,895.6 M861.0,768.9 L806.2,800.6 M806.2,800.6 L751.3,832.3 M861.0,705.6 L915.9,737.3 M202.9,452.3 L257.7,483.9 M148.0,483.9 L202.9,515.6 M477.1,863.9 L531.9,895.6 M93.2,705.6 L148.0,737.3"/>









<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.5" data-role="decor" d="M531.9,388.9 L477.1,420.6 M148.0,737.3 L93.2,768.9 M915.9,547.3 L861.0,578.9 M751.3,832.3 L696.5,863.9 M696.5,420.6 L751.3,452.3 M751.3,452.3 L806.2,483.9 M806.2,483.9 L861.0,515.6 M531.9,388.9 L586.8,420.6 M422.3,388.9 L477.1,420.6 M257.7,420.6 L312.6,452.3 M586.8,863.9 L641.6,895.6 M367.4,863.9 L422.3,895.6"/>

<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.6" data-role="decor" d="M422.3,452.3 L367.4,483.9 M202.9,642.3 L148.0,673.9 M641.6,452.3 L586.8,483.9 M312.6,768.9 L257.7,800.6 M586.8,800.6 L641.6,832.3 M148.0,610.6 L202.9,642.3"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.6" data-role="decor" d="M367.4,483.9 L312.6,515.6 M696.5,483.9 L641.6,515.6 M751.3,515.6 L696.5,547.3 M477.1,800.6 L422.3,832.3 M586.8,800.6 L531.9,832.3 M751.3,578.9 L806.2,610.6 M696.5,737.3 L751.3,768.9 M641.6,768.9 L696.5,800.6 M477.1,800.6 L531.9,832.3 M202.9,705.6 L257.7,737.3"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.6" data-role="decor" d="M312.6,515.6 L257.7,547.3 M257.7,673.9 L202.9,705.6 M806.2,610.6 L751.3,642.3 M806.2,673.9 L751.3,705.6 M202.9,578.9 L257.7,610.6 M257.7,737.3 L312.6,768.9 M312.6,768.9 L367.4,800.6"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.6" data-role="decor" d="M257.7,547.3 L202.9,578.9 M531.9,452.3 L477.1,483.9 M806.2,547.3 L751.3,578.9 M531.9,452.3 L586.8,483.9 M422.3,452.3 L477.1,483.9 M751.3,705.6 L806.2,737.3 M367.4,800.6 L422.3,832.3"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.6" data-role="decor" d="M202.9,578.9 L148.0,610.6 M257.7,737.3 L202.9,768.9 M367.4,800.6 L312.6,832.3 M861.0,642.3 L806.2,673.9 M806.2,737.3 L751.3,768.9 M751.3,768.9 L696.5,800.6 M696.5,483.9 L751.3,515.6 M806.2,610.6 L861.0,642.3 M257.7,483.9 L312.6,515.6 M202.9,515.6 L257.7,547.3 M148.0,673.9 L202.9,705.6"/>



<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.4" data-role="decor" d="M-16.4,705.6 L-71.3,737.3 M93.2,832.3 L38.3,863.9 M148.0,863.9 L93.2,895.6 M202.9,895.6 L148.0,927.2 M1025.6,483.9 L970.7,515.6 M1080.4,578.9 L1025.6,610.6 M1080.4,642.3 L1025.6,673.9 M970.7,832.3 L915.9,863.9 M915.9,863.9 L861.0,895.6 M1025.6,610.6 L1080.4,642.3 M1025.6,673.9 L1080.4,705.6 M970.7,768.9 L1025.6,800.6 M93.2,388.9 L148.0,420.6 M38.3,420.6 L93.2,452.3 M696.5,927.2 L751.3,958.9 M-71.3,547.3 L-16.4,578.9 M257.7,927.2 L312.6,958.9"/>







<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.6" data-role="decor" d="M477.1,483.9 L422.3,515.6 M312.6,705.6 L257.7,737.3 M367.4,737.3 L312.6,768.9 M696.5,737.3 L641.6,768.9 M477.1,483.9 L531.9,515.6 M312.6,515.6 L367.4,547.3 M531.9,768.9 L586.8,800.6 M422.3,768.9 L477.1,800.6"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.7" data-role="decor" d="M422.3,515.6 L367.4,547.3 M312.6,578.9 L257.7,610.6 M641.6,515.6 L586.8,547.3 M751.3,642.3 L696.5,673.9 M696.5,610.6 L751.3,642.3 M257.7,673.9 L312.6,705.6"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.7" data-role="decor" d="M367.4,547.3 L312.6,578.9 M312.6,642.3 L257.7,673.9 M696.5,547.3 L641.6,578.9 M641.6,705.6 L696.5,737.3 M586.8,737.3 L641.6,768.9 M257.7,610.6 L312.6,642.3 M367.4,737.3 L422.3,768.9"/>

<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.6" data-role="decor" d="M257.7,610.6 L202.9,642.3 M586.8,483.9 L641.6,515.6 M751.3,642.3 L806.2,673.9 M367.4,483.9 L422.3,515.6 M202.9,642.3 L257.7,673.9"/>










<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.6" data-role="decor" d="M586.8,483.9 L531.9,515.6 M422.3,768.9 L367.4,800.6 M751.3,705.6 L696.5,737.3 M641.6,768.9 L586.8,800.6 M641.6,515.6 L696.5,547.3 M696.5,547.3 L751.3,578.9 M257.7,547.3 L312.6,578.9"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.7" data-role="decor" d="M531.9,515.6 L477.1,547.3 M477.1,737.3 L422.3,768.9 M586.8,737.3 L531.9,768.9 M641.6,578.9 L696.5,610.6 M477.1,737.3 L531.9,768.9"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.7" data-role="decor" d="M477.1,547.3 L422.3,578.9 M641.6,578.9 L586.8,610.6 M477.1,547.3 L531.9,578.9 M531.9,705.6 L586.8,737.3 M422.3,705.6 L477.1,737.3"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.7" data-role="decor" d="M422.3,578.9 L367.4,610.6 M531.9,705.6 L477.1,737.3 M586.8,673.9 L641.6,705.6 M367.4,673.9 L422.3,705.6"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.7" data-role="decor" d="M367.4,610.6 L312.6,642.3 M586.8,547.3 L531.9,578.9 M312.6,642.3 L367.4,673.9"/>


<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.6" data-role="decor" d="M202.9,705.6 L148.0,737.3 M861.0,578.9 L806.2,610.6 M531.9,832.3 L477.1,863.9 M696.5,800.6 L641.6,832.3 M641.6,452.3 L696.5,483.9 M751.3,515.6 L806.2,547.3 M806.2,673.9 L861.0,705.6 M312.6,452.3 L367.4,483.9"/>










<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.8" data-role="decor" d="M531.9,578.9 L477.1,610.6 M477.1,673.9 L422.3,705.6"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.8" data-role="decor" d="M477.1,610.6 L422.3,642.3 M422.3,642.3 L477.1,673.9"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.8" data-role="decor" d="M422.3,642.3 L367.4,673.9 M641.6,642.3 L586.8,673.9 M367.4,610.6 L422.3,642.3"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.7" data-role="decor" d="M367.4,673.9 L312.6,705.6 M696.5,673.9 L641.6,705.6 M641.6,705.6 L586.8,737.3 M586.8,547.3 L641.6,578.9 M367.4,547.3 L422.3,578.9 M312.6,578.9 L367.4,610.6"/>












<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.8" data-role="decor" d="M586.8,610.6 L531.9,642.3 M531.9,642.3 L586.8,673.9"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.8" data-role="decor" d="M531.9,642.3 L477.1,673.9"/>

<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.7" data-role="decor" d="M422.3,705.6 L367.4,737.3 M696.5,610.6 L641.6,642.3 M641.6,642.3 L696.5,673.9"/>










<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.6" data-role="decor" d="M751.3,578.9 L696.5,610.6 M531.9,768.9 L477.1,800.6 M696.5,673.9 L751.3,705.6"/>


<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.8" data-role="decor" d="M586.8,673.9 L531.9,705.6 M531.9,578.9 L586.8,610.6 M422.3,578.9 L477.1,610.6"/>













































<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.5" data-role="decor" d="M861.0,705.6 L806.2,737.3 M806.2,547.3 L861.0,578.9 M477.1,420.6 L531.9,452.3 M148.0,547.3 L202.9,578.9 M531.9,832.3 L586.8,863.9 M422.3,832.3 L477.1,863.9 M202.9,768.9 L257.7,800.6"/>









































































































<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.1" data-role="decor" d="M367.4,40.6 L422.3,72.3"/>






































































































































<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.7" data-role="decor" d="M531.9,515.6 L586.8,547.3 M422.3,515.6 L477.1,547.3 M312.6,705.6 L367.4,737.3"/>






















<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.7" data-role="decor" d="M586.8,610.6 L641.6,642.3"/>



















<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.8" data-role="decor" d="M477.1,610.6 L531.9,642.3"/>





















<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.8" data-role="decor" d="M477.1,673.9 L531.9,705.6"/>




























































































































































<path class="f-surface-2 s-surface-2" d="M678.2,827.0 L664.8,832.9 L664.8,859.3 L678.2,853.4 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M664.8,832.9 L649.2,836.6 L649.2,863.0 L664.8,859.3 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M649.2,836.6 L632.5,837.9 L632.5,864.3 L649.2,863.0 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M632.5,837.9 L615.8,836.6 L615.8,863.0 L632.5,864.3 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-1 s-surface-1" d="M615.8,836.6 L600.2,832.9 L600.2,859.3 L615.8,863.0 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-1 s-surface-1" d="M600.2,832.9 L586.8,827.0 L586.8,853.4 L600.2,859.3 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-1 s-surface-1" d="M586.8,827.0 L138.9,568.4 L138.9,594.8 L586.8,853.4 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-1 s-surface-1" d="M138.9,568.4 L128.6,560.6 L128.6,587.0 L138.9,594.8 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-1 s-surface-1" d="M128.6,560.6 L122.2,551.6 L122.2,578.0 L128.6,587.0 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-1 s-surface-1" d="M122.2,551.6 L120.0,542.0 L120.0,568.4 L122.2,578.0 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M880.0,695.0 L877.8,704.7 L877.8,731.1 L880.0,721.4 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M877.8,704.7 L871.3,713.7 L871.3,740.1 L877.8,731.1 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M871.3,713.7 L861.0,721.4 L861.0,747.8 L871.3,740.1 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M861.0,721.4 L678.2,827.0 L678.2,853.4 L861.0,747.8 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M678.2,853.4 L664.8,859.3" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M664.8,859.3 L649.2,863.0" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M649.2,863.0 L632.5,864.3" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M632.5,864.3 L615.8,863.0" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M615.8,863.0 L600.2,859.3" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M600.2,859.3 L586.8,853.4" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M586.8,853.4 L138.9,594.8" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M138.9,594.8 L128.6,587.0" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M128.6,587.0 L122.2,578.0" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M122.2,578.0 L120.0,568.4" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M880.0,721.4 L877.8,731.1" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M877.8,731.1 L871.3,740.1" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M871.3,740.1 L861.0,747.8" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M861.0,747.8 L678.2,853.4" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M120.0,568.4 L120.0,542.0" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M880.0,721.4 L880.0,695.0" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-0 s-ink" d="M678.2,827.0 L664.8,832.9 L649.2,836.6 L632.5,837.9 L615.8,836.6 L600.2,832.9 L586.8,827.0 L138.9,568.4 L128.6,560.6 L122.2,551.6 L120.0,542.0 L122.2,532.3 L128.6,523.3 L138.9,515.6 L321.7,410.0 L335.1,404.1 L350.7,400.4 L367.4,399.1 L384.1,400.4 L399.7,404.1 L413.1,410.0 L861.0,668.6 L871.3,676.4 L877.8,685.4 L880.0,695.0 L877.8,704.7 L871.3,713.7 L861.0,721.4 Z" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M833.6,668.6 L723.9,732.0 L723.9,747.8 L833.6,684.5 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-1 s-surface-1" d="M723.9,732.0 L276.0,473.4 L276.0,489.2 L723.9,747.8 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M833.6,684.5 L723.9,747.8" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M723.9,747.8 L276.0,489.2" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M833.6,684.5 L833.6,668.6" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M723.9,747.8 L723.9,732.0" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M276.0,489.2 L276.0,473.4" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-0 s-ink" d="M385.7,410.0 L833.6,668.6 L723.9,732.0 L276.0,473.4 Z" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M778.8,362.6 L755.9,375.7 L755.9,671.3 L778.8,658.1 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-1 s-surface-1" d="M755.9,375.7 L362.8,148.8 L362.8,444.4 L755.9,671.3 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M778.8,658.1 L755.9,671.3" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M755.9,671.3 L362.8,444.4" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M778.8,658.1 L778.8,362.6" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M755.9,671.3 L755.9,375.7" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M362.8,444.4 L362.8,148.8" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-0 s-ink" d="M385.7,135.6 L778.8,362.6 L755.9,375.7 L362.8,148.8 Z" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M362.8,185.8 L755.9,412.7" fill="none" stroke-width="0.7" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-ink s-ink" d="M385.5,180.3 L384.6,176.9 L382.5,173.8 L379.8,172.3 L377.6,172.9 L376.8,175.3 L377.6,178.8 L379.8,181.8 L382.5,183.4 L384.6,182.8 Z" stroke-width="0.7" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M401.9,189.8 L401.1,186.4 L398.9,183.3 L396.2,181.8 L394.1,182.4 L393.2,184.8 L394.1,188.3 L396.2,191.3 L398.9,192.9 L401.1,192.3 Z" fill="none" stroke-width="0.7" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M418.4,199.3 L417.5,195.9 L415.4,192.8 L412.7,191.3 L410.5,191.9 L409.7,194.3 L410.5,197.8 L412.7,200.8 L415.4,202.4 L417.5,201.8 Z" fill="none" stroke-width="0.7" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M559.4,557.8 L559.4,299.2" fill="none" stroke-width="0.7" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-mute" d="M388.9,234.6 L387.7,231.6 L385.5,230.3 L384.3,231.9 L385.5,234.9 L387.7,236.2 Z" stroke="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-3" d="M513.7,305.6 L513.2,303.2 L511.8,300.8 L510.0,299.2 L425.9,250.7 L424.1,250.2 L422.7,251.0 L422.3,252.8 L422.3,252.8 L422.7,255.2 L424.1,257.5 L425.9,259.1 L510.0,307.7 L511.8,308.2 L513.2,307.4 L513.7,305.6 Z" stroke="none" stroke-width="0.5" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2" d="M374.3,275.7 L552.5,378.6 L552.5,351.2 L374.3,248.3 Z" stroke="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-mute" d="M388.9,270.5 L387.7,267.5 L385.5,266.2 L384.3,267.8 L385.5,270.8 L387.7,272.1 Z" stroke="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M399.4,276.5 L413.1,284.4" fill="none" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-3" d="M486.2,325.6 L485.8,323.2 L484.4,320.9 L482.6,319.3 L425.9,286.6 L424.1,286.1 L422.7,286.8 L422.3,288.7 L422.3,288.7 L422.7,291.1 L424.1,293.4 L425.9,295.0 L482.6,327.7 L484.4,328.2 L485.8,327.4 L486.2,325.6 Z" stroke="none" stroke-width="0.5" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2" d="M374.3,311.6 L552.5,414.5 L552.5,387.1 L374.3,284.2 Z" stroke="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-mute" d="M388.9,306.3 L387.7,303.4 L385.5,302.1 L384.3,303.7 L385.5,306.7 L387.7,308.0 Z" stroke="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M399.4,312.4 L413.1,320.3" fill="none" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-3" d="M541.1,393.2 L540.6,390.8 L539.3,388.4 L537.4,386.8 L425.9,322.4 L424.1,322.0 L422.7,322.7 L422.3,324.6 L422.3,324.6 L422.7,326.9 L424.1,329.3 L425.9,330.9 L537.4,395.3 L539.3,395.8 L540.6,395.0 L541.1,393.2 Z" stroke="none" stroke-width="0.5" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-mute" d="M388.9,342.2 L387.7,339.3 L385.5,338.0 L384.3,339.6 L385.5,342.5 L387.7,343.9 Z" stroke="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-3" d="M504.5,407.9 L504.0,405.5 L502.7,403.2 L500.9,401.6 L425.9,358.3 L424.1,357.8 L422.7,358.6 L422.3,360.4 L422.3,360.4 L422.7,362.8 L424.1,365.2 L425.9,366.8 L500.9,410.0 L502.7,410.5 L504.0,409.8 L504.5,407.9 Z" stroke="none" stroke-width="0.5" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-mute" d="M388.9,378.1 L387.7,375.2 L385.5,373.9 L384.3,375.5 L385.5,378.4 L387.7,379.7 Z" stroke="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-3" d="M522.8,454.4 L522.3,452.0 L521.0,449.7 L519.2,448.0 L425.9,394.2 L424.1,393.7 L422.7,394.5 L422.3,396.3 L422.3,396.3 L422.7,398.7 L424.1,401.0 L425.9,402.7 L519.2,456.5 L521.0,457.0 L522.3,456.2 L522.8,454.4 Z" stroke="none" stroke-width="0.5" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-mute" d="M388.9,414.0 L387.7,411.1 L385.5,409.7 L384.3,411.4 L385.5,414.3 L387.7,415.6 Z" stroke="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-3" d="M477.1,463.9 L476.6,461.5 L475.3,459.2 L473.4,457.5 L425.9,430.1 L424.1,429.6 L422.7,430.4 L422.3,432.2 L422.3,432.2 L422.7,434.6 L424.1,436.9 L425.9,438.5 L473.4,466.0 L475.3,466.5 L476.6,465.7 L477.1,463.9 Z" stroke="none" stroke-width="0.5" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-mute" d="M585.4,348.0 L584.3,345.1 L582.0,343.8 L580.9,345.4 L582.0,348.3 L584.3,349.7 Z" stroke="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-3" d="M737.6,434.9 L737.1,432.5 L735.8,430.1 L734.0,428.5 L622.4,364.1 L620.6,363.6 L619.3,364.4 L618.8,366.2 L618.8,366.2 L619.3,368.6 L620.6,371.0 L622.4,372.6 L734.0,437.0 L735.8,437.5 L737.1,436.7 L737.6,434.9 Z" stroke="none" stroke-width="0.5" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-accent-tint" d="M570.8,389.2 L749.0,492.1 L749.0,464.7 L570.8,361.8 Z" stroke="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-mute" d="M585.4,383.9 L584.3,381.0 L582.0,379.7 L580.9,381.3 L582.0,384.2 L584.3,385.6 Z" stroke="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-accent" d="M595.9,390.0 L609.6,397.9" fill="none" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-accent" d="M602.8,401.9 L602.8,386.0" fill="none" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-3" d="M701.1,449.6 L700.6,447.2 L699.2,444.9 L697.4,443.3 L622.4,400.0 L620.6,399.5 L619.3,400.3 L618.8,402.1 L618.8,402.1 L619.3,404.5 L620.6,406.8 L622.4,408.5 L697.4,451.7 L699.2,452.2 L700.6,451.5 L701.1,449.6 Z" stroke="none" stroke-width="0.5" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-accent-tint" d="M570.8,425.1 L749.0,528.0 L749.0,500.6 L570.8,397.6 Z" stroke="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-mute" d="M585.4,419.8 L584.3,416.9 L582.0,415.5 L580.9,417.2 L582.0,420.1 L584.3,421.4 Z" stroke="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-accent" d="M595.9,425.9 L609.6,433.8" fill="none" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-accent" d="M602.8,437.8 L602.8,421.9" fill="none" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-3" d="M719.3,496.1 L718.8,493.7 L717.5,491.4 L715.7,489.7 L622.4,435.9 L620.6,435.4 L619.3,436.2 L618.8,438.0 L618.8,438.0 L619.3,440.4 L620.6,442.7 L622.4,444.4 L715.7,498.2 L717.5,498.7 L718.8,497.9 L719.3,496.1 Z" stroke="none" stroke-width="0.5" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-accent-tint" d="M570.8,461.0 L749.0,563.9 L749.0,536.4 L570.8,433.5 Z" stroke="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-mute" d="M585.4,455.7 L584.3,452.8 L582.0,451.4 L580.9,453.1 L582.0,456.0 L584.3,457.3 Z" stroke="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-accent" d="M595.9,461.8 L609.6,469.7" fill="none" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-accent" d="M602.8,473.6 L602.8,457.8" fill="none" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-3" d="M673.6,505.6 L673.1,503.2 L671.8,500.9 L670.0,499.2 L622.4,471.8 L620.6,471.3 L619.3,472.1 L618.8,473.9 L618.8,473.9 L619.3,476.3 L620.6,478.6 L622.4,480.2 L670.0,507.7 L671.8,508.2 L673.1,507.4 L673.6,505.6 Z" stroke="none" stroke-width="0.5" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-mute" d="M585.4,491.6 L584.3,488.6 L582.0,487.3 L580.9,488.9 L582.0,491.9 L584.3,493.2 Z" stroke="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-3" d="M710.2,562.6 L709.7,560.2 L708.4,557.9 L706.5,556.2 L622.4,507.7 L620.6,507.2 L619.3,508.0 L618.8,509.8 L618.8,509.8 L619.3,512.2 L620.6,514.5 L622.4,516.1 L706.5,564.7 L708.4,565.2 L709.7,564.4 L710.2,562.6 Z" stroke="none" stroke-width="0.5" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-mute" d="M585.4,527.5 L584.3,524.5 L582.0,523.2 L580.9,524.8 L582.0,527.8 L584.3,529.1 Z" stroke="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-3" d="M682.8,582.6 L682.3,580.2 L680.9,577.9 L679.1,576.3 L622.4,543.6 L620.6,543.1 L619.3,543.9 L618.8,545.7 L618.8,545.7 L619.3,548.1 L620.6,550.4 L622.4,552.0 L679.1,584.7 L680.9,585.2 L682.3,584.5 L682.8,582.6 Z" stroke="none" stroke-width="0.5" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2" d="M763.7,451.5 L764.4,447.9 L766.4,444.4 L769.2,442.0 L769.2,442.0 L771.9,441.2 L773.9,442.4 L774.6,445.1 L774.6,590.8 L773.9,594.4 L771.9,597.9 L769.2,600.3 L769.2,600.3 L766.4,601.0 L764.4,599.9 L763.7,597.1 Z" stroke="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-mute" d="M605.1,483.9 L568.5,436.4" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2 2.5"/>
<path class="f-accent s-accent" d="M625.2,459.7 L623.8,453.9 L620.1,448.7 L615.6,446.1 L612.0,447.1 L610.6,451.2 L612.0,457.0 L615.6,462.2 L620.1,464.8 L623.8,463.8 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-accent s-accent" d="M669.1,457.5 L667.9,448.7 L664.7,439.5 L659.6,430.8 L653.3,423.3 L646.2,418.0 L536.5,354.6 L529.5,351.8 L523.1,351.9 L518.0,354.8 L514.8,360.3 L513.7,367.8 L513.7,410.0 L514.8,418.8 L518.0,428.1 L523.1,436.8 L529.5,444.3 L536.5,449.6 L646.2,513.0 L653.3,515.7 L659.6,515.7 L664.7,512.8 L667.9,507.3 L669.1,499.8 Z" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-accent s-accent" d="M536.5,447.5 L504.5,462.8 L563.9,463.4 Z" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-accent" d="M540.2,448.6 L561.7,461.0" fill="none" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-0" d="M641.6,452.8 L641.1,450.1 L639.6,447.5 L637.5,445.7 L545.2,392.4 L543.1,391.8 L541.6,392.7 L541.1,394.7 L541.1,394.7 L541.6,397.4 L543.1,400.0 L545.2,401.9 L637.5,455.2 L639.6,455.7 L641.1,454.9 L641.6,452.8 Z" stroke="none" stroke-width="0.5" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-0" d="M606.4,459.9 L605.9,457.2 L604.4,454.6 L602.3,452.8 L545.2,419.8 L543.1,419.3 L541.6,420.1 L541.1,422.2 L541.1,422.2 L541.6,424.9 L543.1,427.5 L545.2,429.3 L602.3,462.3 L604.4,462.8 L605.9,462.0 L606.4,459.9 Z" stroke="none" stroke-width="0.5" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-0 s-ink" d="M312.6,534.1 L312.0,529.7 L310.4,525.1 L307.9,520.7 L304.7,517.0 L301.1,514.3 L205.2,458.9 L201.6,457.5 L198.4,457.5 L195.9,459.0 L194.3,461.7 L193.7,465.5 L193.7,534.1 L194.3,538.5 L195.9,543.1 L198.4,547.5 L201.6,551.2 L205.2,553.9 L301.1,609.3 L304.7,610.7 L307.9,610.6 L310.4,609.2 L312.0,606.4 L312.6,602.7 Z" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-0 s-ink" d="M230.3,502.4 L229.7,499.4 L228.0,496.5 L225.7,494.5 L216.6,489.2 L214.3,488.6 L212.6,489.6 L212.0,491.9 L212.0,502.4 L212.6,505.4 L214.3,508.3 L216.6,510.3 L225.7,515.6 L228.0,516.2 L229.7,515.2 L230.3,513.0 Z" stroke-width="0.7" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-3" d="M294.3,544.1 L293.8,541.7 L292.5,539.4 L290.6,537.8 L243.1,510.3 L241.3,509.8 L239.9,510.6 L239.4,512.4 L239.4,512.4 L239.9,514.8 L241.3,517.1 L243.1,518.8 L290.6,546.2 L292.5,546.7 L293.8,545.9 L294.3,544.1 Z" stroke="none" stroke-width="0.5" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-0 s-ink" d="M230.3,537.2 L229.7,534.2 L228.0,531.3 L225.7,529.3 L216.6,524.0 L214.3,523.4 L212.6,524.4 L212.0,526.7 L212.0,537.2 L212.6,540.2 L214.3,543.1 L216.6,545.2 L225.7,550.4 L228.0,551.0 L229.7,550.1 L230.3,547.8 Z" stroke-width="0.7" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-3" d="M308.0,586.8 L307.5,584.5 L306.2,582.1 L304.3,580.5 L243.1,545.2 L241.3,544.7 L239.9,545.4 L239.4,547.3 L239.4,547.3 L239.9,549.7 L241.3,552.0 L243.1,553.6 L304.3,589.0 L306.2,589.4 L307.5,588.7 L308.0,586.8 Z" stroke="none" stroke-width="0.5" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-accent" d="M215.4,499.1 L219.9,506.9 L227.7,500.5" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/></g>`

export function LiniqoCodeReviewDiff(props: Omit<IllustrationProps, "art" | "svg" | "label"> & { label?: string }) {
  return <Illustration art={art} label="Code review diff" {...props} />
}
