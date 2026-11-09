import { Illustration, type IllustrationProps } from "@/components/liniqo/illustration"

const art = `<g fill="none" stroke-linejoin="round" stroke-linecap="round"><path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.0" data-role="decor" d="M478.9,-5.1 L436.7,19.1 M478.9,-5.1 L521.0,19.1"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.0" data-role="decor" d="M436.7,19.1 L394.5,43.5 M521.0,19.1 L478.9,43.5 M521.0,19.1 L563.2,43.5 M436.7,19.1 L478.9,43.5"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.1" data-role="decor" d="M394.5,43.5 L352.4,67.8 M478.9,43.5 L436.7,67.8 M563.2,43.5 L521.0,67.8 M563.2,43.5 L605.4,67.8 M478.9,43.5 L521.0,67.8 M394.5,43.5 L436.7,67.8"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.1" data-role="decor" d="M352.4,67.8 L310.2,92.2 M-237.9,457.4 L-280.0,481.7 M-237.9,506.0 L-280.0,530.4 M1280.0,457.4 L1237.9,481.7 M1280.0,506.0 L1237.9,530.4 M1280.0,554.7 L1237.9,579.1 M1237.9,433.0 L1280.0,457.4 M1237.9,481.7 L1280.0,506.0 M1237.9,530.4 L1280.0,554.7 M-280.0,433.0 L-237.9,457.4 M-280.0,481.7 L-237.9,506.0 M-280.0,530.4 L-237.9,554.7"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.1" data-role="decor" d="M310.2,92.2 L268.0,116.5 M-195.7,384.3 L-237.9,408.7 M478.9,919.9 L436.7,944.3 M563.2,919.9 L521.0,944.3 M647.5,919.9 L605.4,944.3 M1195.7,408.7 L1237.9,433.0 M-237.9,408.7 L-195.7,433.0 M563.2,919.9 L605.4,944.3 M394.5,919.9 L436.7,944.3"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.1" data-role="decor" d="M268.0,116.5 L225.9,140.9 M-153.5,360.0 L-195.7,384.3 M394.5,92.2 L352.4,116.5 M-195.7,481.7 L-237.9,506.0 M647.5,92.2 L605.4,116.5 M1237.9,481.7 L1195.7,506.0 M689.7,895.6 L647.5,919.9 M563.2,92.2 L605.4,116.5 M1195.7,506.0 L1237.9,530.4 M394.5,92.2 L436.7,116.5 M-237.9,506.0 L-195.7,530.4"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.2" data-role="decor" d="M225.9,140.9 L183.7,165.2 M-111.4,335.6 L-153.5,360.0 M-153.5,408.7 L-195.7,433.0 M1195.7,408.7 L1153.5,433.0 M436.7,895.6 L394.5,919.9 M521.0,895.6 L478.9,919.9 M605.4,895.6 L563.2,919.9 M689.7,116.5 L731.9,140.9 M1153.5,433.0 L1195.7,457.4 M1153.5,579.1 L1195.7,603.4 M268.0,116.5 L310.2,140.9 M-195.7,433.0 L-153.5,457.4 M521.0,895.6 L563.2,919.9 M436.7,895.6 L478.9,919.9 M-195.7,579.1 L-153.5,603.4"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.2" data-role="decor" d="M183.7,165.2 L141.5,189.6 M-27.0,286.9 L-69.2,311.3 M-111.4,384.3 L-153.5,408.7 M436.7,116.5 L394.5,140.9 M521.0,116.5 L478.9,140.9 M605.4,116.5 L563.2,140.9 M1153.5,384.3 L1111.4,408.7 M394.5,871.2 L352.4,895.6 M647.5,871.2 L605.4,895.6 M731.9,140.9 L774.0,165.2 M521.0,116.5 L563.2,140.9 M436.7,116.5 L478.9,140.9 M1111.4,603.4 L1153.5,627.8 M225.9,140.9 L268.0,165.2 M647.5,871.2 L689.7,895.6 M-153.5,603.4 L-111.4,627.8 M310.2,871.2 L352.4,895.6"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.2" data-role="decor" d="M141.5,189.6 L99.4,213.9 M99.4,213.9 L57.2,238.2 M15.0,262.6 L-27.0,286.9 M310.2,140.9 L268.0,165.2 M-111.4,579.1 L-153.5,603.4 M731.9,140.9 L689.7,165.2 M478.9,871.2 L436.7,895.6 M563.2,871.2 L521.0,895.6 M1153.5,579.1 L1111.4,603.4 M1111.4,652.1 L1069.2,676.5 M774.0,846.9 L731.9,871.2 M774.0,165.2 L816.2,189.6 M1069.2,335.6 L1111.4,360.0 M1111.4,408.7 L1153.5,433.0 M183.7,165.2 L225.9,189.6 M-111.4,335.6 L-69.2,360.0 M-153.5,408.7 L-111.4,433.0 M563.2,871.2 L605.4,895.6 M478.9,871.2 L521.0,895.6 M394.5,871.2 L436.7,895.6"/>

<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.2" data-role="decor" d="M57.2,238.2 L15.0,262.6 M-69.2,360.0 L-111.4,384.3 M-111.4,433.0 L-153.5,457.4 M-111.4,530.4 L-153.5,554.7 M1111.4,360.0 L1069.2,384.3 M1153.5,433.0 L1111.4,457.4 M1153.5,530.4 L1111.4,554.7 M816.2,822.5 L774.0,846.9 M1027.0,311.3 L1069.2,335.6 M647.5,140.9 L689.7,165.2 M1111.4,457.4 L1153.5,481.7 M1111.4,554.7 L1153.5,579.1 M310.2,140.9 L352.4,165.2 M-69.2,311.3 L-27.0,335.6 M689.7,846.9 L731.9,871.2 M-153.5,457.4 L-111.4,481.7 M-153.5,554.7 L-111.4,579.1 M268.0,846.9 L310.2,871.2"/>


<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.2" data-role="decor" d="M-69.2,311.3 L-111.4,335.6 M352.4,116.5 L310.2,140.9 M-153.5,457.4 L-195.7,481.7 M-153.5,506.0 L-195.7,530.4 M-153.5,554.7 L-195.7,579.1 M689.7,116.5 L647.5,140.9 M1195.7,457.4 L1153.5,481.7 M1195.7,506.0 L1153.5,530.4 M1195.7,554.7 L1153.5,579.1 M1153.5,627.8 L1111.4,652.1 M731.9,871.2 L689.7,895.6 M1111.4,360.0 L1153.5,384.3 M605.4,116.5 L647.5,140.9 M1153.5,481.7 L1195.7,506.0 M1153.5,530.4 L1195.7,554.7 M352.4,116.5 L394.5,140.9 M-153.5,360.0 L-111.4,384.3 M-195.7,481.7 L-153.5,506.0 M-195.7,530.4 L-153.5,554.7"/>



<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.1" data-role="decor" d="M-237.9,408.7 L-280.0,433.0 M521.0,944.3 L478.9,968.6 M605.4,944.3 L563.2,968.6 M521.0,944.3 L563.2,968.6 M436.7,944.3 L478.9,968.6"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.1" data-role="decor" d="M-280.0,433.0 L-322.2,457.4 M-280.0,481.7 L-322.2,506.0 M1322.2,481.7 L1280.0,506.0 M1322.2,530.4 L1280.0,554.7 M1280.0,457.4 L1322.2,481.7 M1280.0,506.0 L1322.2,530.4 M-322.2,457.4 L-280.0,481.7 M-322.2,506.0 L-280.0,530.4"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.0" data-role="decor" d="M-322.2,457.4 L-364.4,481.7 M1364.4,506.0 L1322.2,530.4 M1322.2,481.7 L1364.4,506.0 M-364.4,481.7 L-322.2,506.0"/>


<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.1" data-role="decor" d="M436.7,67.8 L394.5,92.2 M521.0,67.8 L478.9,92.2 M605.4,67.8 L563.2,92.2 M605.4,67.8 L647.5,92.2 M521.0,67.8 L563.2,92.2 M436.7,67.8 L478.9,92.2 M352.4,67.8 L394.5,92.2"/>



<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.2" data-role="decor" d="M268.0,165.2 L225.9,189.6 M394.5,140.9 L352.4,165.2 M-111.4,481.7 L-153.5,506.0 M647.5,140.9 L605.4,165.2 M774.0,165.2 L731.9,189.6 M352.4,846.9 L310.2,871.2 M1153.5,481.7 L1111.4,506.0 M689.7,846.9 L647.5,871.2 M1069.2,676.5 L1027.0,700.8 M816.2,189.6 L858.4,213.9 M984.9,286.9 L1027.0,311.3 M563.2,140.9 L605.4,165.2 M1111.4,506.0 L1153.5,530.4 M394.5,140.9 L436.7,165.2 M1069.2,627.8 L1111.4,652.1 M141.5,189.6 L183.7,213.9 M-27.0,286.9 L15.0,311.3 M-153.5,506.0 L-111.4,530.4 M-111.4,627.8 L-69.2,652.1"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.2" data-role="decor" d="M225.9,189.6 L183.7,213.9 M-69.2,408.7 L-111.4,433.0 M816.2,189.6 L774.0,213.9 M1111.4,408.7 L1069.2,433.0 M436.7,846.9 L394.5,871.2 M521.0,846.9 L478.9,871.2 M605.4,846.9 L563.2,871.2 M984.9,725.1 L942.7,749.5 M942.7,749.5 L900.5,773.8 M900.5,773.8 L858.4,798.2 M1069.2,433.0 L1111.4,457.4 M1069.2,579.1 L1111.4,603.4 M1027.0,652.1 L1069.2,676.5 M-111.4,433.0 L-69.2,457.4 M521.0,846.9 L563.2,871.2 M436.7,846.9 L478.9,871.2 M-111.4,579.1 L-69.2,603.4 M-69.2,652.1 L-27.0,676.5"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.2" data-role="decor" d="M183.7,213.9 L141.5,238.2 M57.2,286.9 L15.0,311.3 M15.0,311.3 L-27.0,335.6 M352.4,165.2 L310.2,189.6 M-69.2,457.4 L-111.4,481.7 M-69.2,506.0 L-111.4,530.4 M-69.2,554.7 L-111.4,579.1 M689.7,165.2 L647.5,189.6 M-27.0,627.8 L-69.2,652.1 M858.4,213.9 L816.2,238.2 M984.9,286.9 L942.7,311.3 M1027.0,311.3 L984.9,335.6 M310.2,822.5 L268.0,846.9 M1111.4,457.4 L1069.2,481.7 M1111.4,506.0 L1069.2,530.4 M1111.4,554.7 L1069.2,579.1 M1069.2,627.8 L1027.0,652.1 M731.9,822.5 L689.7,846.9 M731.9,189.6 L774.0,213.9 M1027.0,360.0 L1069.2,384.3 M605.4,165.2 L647.5,189.6 M1069.2,481.7 L1111.4,506.0 M1069.2,530.4 L1111.4,554.7 M352.4,165.2 L394.5,189.6 M225.9,189.6 L268.0,213.9 M984.9,676.5 L1027.0,700.8 M774.0,798.2 L816.2,822.5 M-69.2,360.0 L-27.0,384.3 M-111.4,481.7 L-69.2,506.0 M-111.4,530.4 L-69.2,554.7 M-27.0,676.5 L15.0,700.8 M183.7,798.2 L225.9,822.5"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.2" data-role="decor" d="M141.5,238.2 L99.4,262.6 M99.4,262.6 L57.2,286.9 M-27.0,384.3 L-69.2,408.7 M436.7,165.2 L394.5,189.6 M605.4,165.2 L563.2,189.6 M900.5,238.2 L858.4,262.6 M942.7,262.6 L900.5,286.9 M268.0,798.2 L225.9,822.5 M1069.2,384.3 L1027.0,408.7 M774.0,798.2 L731.9,822.5 M984.9,335.6 L1027.0,360.0 M942.7,700.8 L984.9,725.1 M816.2,773.8 L858.4,798.2 M-27.0,335.6 L15.0,360.0 M647.5,822.5 L689.7,846.9 M310.2,822.5 L352.4,846.9 M15.0,700.8 L57.2,725.1 M141.5,773.8 L183.7,798.2"/>



<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.2" data-role="decor" d="M-27.0,335.6 L-69.2,360.0 M478.9,140.9 L436.7,165.2 M563.2,140.9 L521.0,165.2 M-69.2,603.4 L-111.4,627.8 M1069.2,335.6 L1027.0,360.0 M1111.4,603.4 L1069.2,627.8 M1027.0,700.8 L984.9,725.1 M858.4,798.2 L816.2,822.5 M858.4,213.9 L900.5,238.2 M900.5,238.2 L942.7,262.6 M942.7,262.6 L984.9,286.9 M689.7,165.2 L731.9,189.6 M1069.2,384.3 L1111.4,408.7 M478.9,140.9 L521.0,165.2 M268.0,165.2 L310.2,189.6 M99.4,213.9 L141.5,238.2 M57.2,238.2 L99.4,262.6 M15.0,262.6 L57.2,286.9 M731.9,822.5 L774.0,846.9 M-111.4,384.3 L-69.2,408.7 M605.4,846.9 L647.5,871.2 M352.4,846.9 L394.5,871.2 M225.9,822.5 L268.0,846.9"/>



<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.1" data-role="decor" d="M-195.7,433.0 L-237.9,457.4 M-195.7,530.4 L-237.9,554.7 M1237.9,433.0 L1195.7,457.4 M1237.9,530.4 L1195.7,554.7 M1237.9,579.1 L1195.7,603.4 M647.5,92.2 L689.7,116.5 M1195.7,457.4 L1237.9,481.7 M1195.7,554.7 L1237.9,579.1 M310.2,92.2 L352.4,116.5 M-237.9,457.4 L-195.7,481.7 M478.9,919.9 L521.0,944.3 M-237.9,554.7 L-195.7,579.1"/>




<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.1" data-role="decor" d="M478.9,92.2 L436.7,116.5 M563.2,92.2 L521.0,116.5 M1195.7,603.4 L1153.5,627.8 M1153.5,384.3 L1195.7,408.7 M478.9,92.2 L521.0,116.5 M-195.7,384.3 L-153.5,408.7 M605.4,895.6 L647.5,919.9 M352.4,895.6 L394.5,919.9"/>



<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.3" data-role="decor" d="M310.2,189.6 L268.0,213.9 M521.0,165.2 L478.9,189.6 M731.9,189.6 L689.7,213.9 M15.0,652.1 L-27.0,676.5 M394.5,822.5 L352.4,846.9 M647.5,822.5 L605.4,846.9 M1027.0,652.1 L984.9,676.5 M774.0,213.9 L816.2,238.2 M1027.0,408.7 L1069.2,433.0 M521.0,165.2 L563.2,189.6 M436.7,165.2 L478.9,189.6 M1027.0,603.4 L1069.2,627.8 M183.7,213.9 L225.9,238.2 M900.5,725.1 L942.7,749.5 M858.4,749.5 L900.5,773.8 M-69.2,408.7 L-27.0,433.0 M563.2,822.5 L605.4,846.9 M394.5,822.5 L436.7,846.9 M-69.2,603.4 L-27.0,627.8 M57.2,725.1 L99.4,749.5 M99.4,749.5 L141.5,773.8"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.3" data-role="decor" d="M268.0,213.9 L225.9,238.2 M394.5,189.6 L352.4,213.9 M-27.0,481.7 L-69.2,506.0 M-27.0,530.4 L-69.2,554.7 M647.5,189.6 L605.4,213.9 M774.0,213.9 L731.9,238.2 M99.4,700.8 L57.2,725.1 M141.5,725.1 L99.4,749.5 M183.7,749.5 L141.5,773.8 M352.4,798.2 L310.2,822.5 M1069.2,481.7 L1027.0,506.0 M1069.2,530.4 L1027.0,554.7 M689.7,798.2 L647.5,822.5 M942.7,700.8 L900.5,725.1 M900.5,725.1 L858.4,749.5 M858.4,749.5 L816.2,773.8 M1027.0,457.4 L1069.2,481.7 M1027.0,506.0 L1069.2,530.4 M984.9,627.8 L1027.0,652.1 M-69.2,457.4 L-27.0,481.7 M-69.2,506.0 L-27.0,530.4 M-27.0,627.8 L15.0,652.1"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.3" data-role="decor" d="M225.9,238.2 L183.7,262.6 M57.2,335.6 L15.0,360.0 M478.9,189.6 L436.7,213.9 M563.2,189.6 L521.0,213.9 M15.0,603.4 L-27.0,627.8 M816.2,238.2 L774.0,262.6 M984.9,335.6 L942.7,360.0 M1027.0,603.4 L984.9,627.8 M689.7,213.9 L731.9,238.2 M984.9,384.3 L1027.0,408.7 M563.2,189.6 L605.4,213.9 M394.5,189.6 L436.7,213.9 M268.0,213.9 L310.2,238.2 M942.7,652.1 L984.9,676.5 M731.9,773.8 L774.0,798.2 M-27.0,384.3 L15.0,408.7 M605.4,798.2 L647.5,822.5 M352.4,798.2 L394.5,822.5 M15.0,652.1 L57.2,676.5 M225.9,773.8 L268.0,798.2"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.3" data-role="decor" d="M183.7,262.6 L141.5,286.9 M141.5,286.9 L99.4,311.3 M99.4,311.3 L57.2,335.6 M15.0,408.7 L-27.0,433.0 M858.4,262.6 L816.2,286.9 M900.5,286.9 L858.4,311.3 M942.7,311.3 L900.5,335.6 M1027.0,408.7 L984.9,433.0 M436.7,798.2 L394.5,822.5 M605.4,798.2 L563.2,822.5 M478.9,189.6 L521.0,213.9 M984.9,579.1 L1027.0,603.4 M774.0,749.5 L816.2,773.8 M-27.0,579.1 L15.0,603.4 M183.7,749.5 L225.9,773.8"/>



<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.3" data-role="decor" d="M15.0,360.0 L-27.0,384.3 M-27.0,433.0 L-69.2,457.4 M-27.0,579.1 L-69.2,603.4 M57.2,676.5 L15.0,700.8 M225.9,773.8 L183.7,798.2 M1027.0,360.0 L984.9,384.3 M1069.2,433.0 L1027.0,457.4 M478.9,822.5 L436.7,846.9 M563.2,822.5 L521.0,846.9 M1069.2,579.1 L1027.0,603.4 M984.9,676.5 L942.7,700.8 M816.2,773.8 L774.0,798.2 M816.2,238.2 L858.4,262.6 M858.4,262.6 L900.5,286.9 M900.5,286.9 L942.7,311.3 M942.7,311.3 L984.9,335.6 M647.5,189.6 L689.7,213.9 M1027.0,554.7 L1069.2,579.1 M310.2,189.6 L352.4,213.9 M141.5,238.2 L183.7,262.6 M99.4,262.6 L141.5,286.9 M57.2,286.9 L99.4,311.3 M15.0,311.3 L57.2,335.6 M689.7,798.2 L731.9,822.5 M478.9,822.5 L521.0,846.9 M-69.2,554.7 L-27.0,579.1 M268.0,798.2 L310.2,822.5"/>












<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.3" data-role="decor" d="M352.4,213.9 L310.2,238.2 M15.0,554.7 L-27.0,579.1 M689.7,213.9 L647.5,238.2 M57.2,627.8 L15.0,652.1 M310.2,773.8 L268.0,798.2 M521.0,798.2 L478.9,822.5 M1027.0,554.7 L984.9,579.1 M984.9,627.8 L942.7,652.1 M731.9,773.8 L689.7,798.2 M731.9,238.2 L774.0,262.6 M942.7,360.0 L984.9,384.3 M984.9,433.0 L1027.0,457.4 M225.9,238.2 L268.0,262.6 M900.5,676.5 L942.7,700.8 M858.4,700.8 L900.5,725.1 M816.2,725.1 L858.4,749.5 M15.0,360.0 L57.2,384.3 M-27.0,433.0 L15.0,457.4 M521.0,798.2 L563.2,822.5 M436.7,798.2 L478.9,822.5 M57.2,676.5 L99.4,700.8 M99.4,700.8 L141.5,725.1 M141.5,725.1 L183.7,749.5"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.3" data-role="decor" d="M310.2,238.2 L268.0,262.6 M436.7,213.9 L394.5,238.2 M521.0,213.9 L478.9,238.2 M605.4,213.9 L563.2,238.2 M731.9,238.2 L689.7,262.6 M99.4,652.1 L57.2,676.5 M225.9,725.1 L183.7,749.5 M394.5,773.8 L352.4,798.2 M647.5,773.8 L605.4,798.2 M942.7,652.1 L900.5,676.5 M816.2,725.1 L774.0,749.5 M816.2,286.9 L858.4,311.3 M858.4,311.3 L900.5,335.6 M521.0,213.9 L563.2,238.2 M436.7,213.9 L478.9,238.2 M942.7,603.4 L984.9,627.8 M141.5,286.9 L183.7,311.3 M99.4,311.3 L141.5,335.6 M15.0,603.4 L57.2,627.8"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.3" data-role="decor" d="M268.0,262.6 L225.9,286.9 M141.5,335.6 L99.4,360.0 M57.2,433.0 L15.0,457.4 M774.0,262.6 L731.9,286.9 M900.5,335.6 L858.4,360.0 M984.9,433.0 L942.7,457.4 M478.9,773.8 L436.7,798.2 M563.2,773.8 L521.0,798.2 M647.5,238.2 L689.7,262.6 M942.7,554.7 L984.9,579.1 M310.2,238.2 L352.4,262.6 M900.5,627.8 L942.7,652.1 M478.9,773.8 L521.0,798.2 M15.0,554.7 L57.2,579.1 M57.2,627.8 L99.4,652.1"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.4" data-role="decor" d="M225.9,286.9 L183.7,311.3 M183.7,311.3 L141.5,335.6 M394.5,238.2 L352.4,262.6 M57.2,481.7 L15.0,506.0 M57.2,530.4 L15.0,554.7 M647.5,238.2 L605.4,262.6 M816.2,286.9 L774.0,311.3 M858.4,311.3 L816.2,335.6 M352.4,749.5 L310.2,773.8 M984.9,481.7 L942.7,506.0 M984.9,530.4 L942.7,554.7 M689.7,749.5 L647.5,773.8 M900.5,384.3 L942.7,408.7 M942.7,457.4 L984.9,481.7 M942.7,506.0 L984.9,530.4 M858.4,652.1 L900.5,676.5 M731.9,725.1 L774.0,749.5 M57.2,384.3 L99.4,408.7 M15.0,457.4 L57.2,481.7 M15.0,506.0 L57.2,530.4 M99.4,652.1 L141.5,676.5 M225.9,725.1 L268.0,749.5"/>


<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.3" data-role="decor" d="M99.4,360.0 L57.2,384.3 M57.2,579.1 L15.0,603.4 M141.5,676.5 L99.4,700.8 M183.7,700.8 L141.5,725.1 M942.7,360.0 L900.5,384.3 M984.9,579.1 L942.7,603.4 M900.5,676.5 L858.4,700.8 M858.4,700.8 L816.2,725.1 M942.7,408.7 L984.9,433.0 M689.7,749.5 L731.9,773.8 M15.0,408.7 L57.2,433.0 M563.2,773.8 L605.4,798.2 M394.5,773.8 L436.7,798.2 M268.0,749.5 L310.2,773.8"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.3" data-role="decor" d="M57.2,384.3 L15.0,408.7 M15.0,457.4 L-27.0,481.7 M15.0,506.0 L-27.0,530.4 M268.0,749.5 L225.9,773.8 M984.9,384.3 L942.7,408.7 M1027.0,457.4 L984.9,481.7 M1027.0,506.0 L984.9,530.4 M774.0,749.5 L731.9,773.8 M774.0,262.6 L816.2,286.9 M900.5,335.6 L942.7,360.0 M605.4,213.9 L647.5,238.2 M984.9,481.7 L1027.0,506.0 M984.9,530.4 L1027.0,554.7 M352.4,213.9 L394.5,238.2 M183.7,262.6 L225.9,286.9 M57.2,335.6 L99.4,360.0 M647.5,773.8 L689.7,798.2 M-27.0,481.7 L15.0,506.0 M-27.0,530.4 L15.0,554.7 M310.2,773.8 L352.4,798.2"/>













<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.4" data-role="decor" d="M352.4,262.6 L310.2,286.9 M99.4,408.7 L57.2,433.0 M689.7,262.6 L647.5,286.9 M141.5,627.8 L99.4,652.1 M310.2,725.1 L268.0,749.5 M942.7,408.7 L900.5,433.0 M436.7,749.5 L394.5,773.8 M605.4,749.5 L563.2,773.8 M900.5,627.8 L858.4,652.1 M731.9,725.1 L689.7,749.5 M731.9,286.9 L774.0,311.3 M858.4,360.0 L900.5,384.3 M478.9,238.2 L521.0,262.6 M900.5,579.1 L942.7,603.4 M225.9,286.9 L268.0,311.3 M99.4,360.0 L141.5,384.3 M57.2,579.1 L99.4,603.4"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.4" data-role="decor" d="M310.2,286.9 L268.0,311.3 M141.5,384.3 L99.4,408.7 M99.4,457.4 L57.2,481.7 M99.4,506.0 L57.2,530.4 M731.9,286.9 L689.7,311.3 M225.9,676.5 L183.7,700.8 M900.5,384.3 L858.4,408.7 M942.7,457.4 L900.5,481.7 M942.7,506.0 L900.5,530.4 M816.2,676.5 L774.0,700.8 M605.4,262.6 L647.5,286.9 M900.5,481.7 L942.7,506.0 M900.5,530.4 L942.7,554.7 M352.4,262.6 L394.5,286.9 M858.4,603.4 L900.5,627.8 M647.5,725.1 L689.7,749.5 M57.2,481.7 L99.4,506.0 M57.2,530.4 L99.4,554.7 M99.4,603.4 L141.5,627.8 M310.2,725.1 L352.4,749.5"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.4" data-role="decor" d="M268.0,311.3 L225.9,335.6 M183.7,360.0 L141.5,384.3 M436.7,262.6 L394.5,286.9 M605.4,262.6 L563.2,286.9 M774.0,311.3 L731.9,335.6 M858.4,360.0 L816.2,384.3 M394.5,725.1 L352.4,749.5 M647.5,725.1 L605.4,749.5"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.4" data-role="decor" d="M225.9,335.6 L183.7,360.0 M521.0,262.6 L478.9,286.9 M141.5,579.1 L99.4,603.4 M816.2,335.6 L774.0,360.0 M900.5,579.1 L858.4,603.4 M647.5,286.9 L689.7,311.3 M858.4,408.7 L900.5,433.0 M521.0,262.6 L563.2,286.9 M436.7,262.6 L478.9,286.9 M310.2,286.9 L352.4,311.3 M816.2,627.8 L858.4,652.1 M689.7,700.8 L731.9,725.1 M99.4,408.7 L141.5,433.0 M563.2,725.1 L605.4,749.5 M394.5,725.1 L436.7,749.5 M141.5,627.8 L183.7,652.1 M268.0,700.8 L310.2,725.1"/>














<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.4" data-role="decor" d="M478.9,238.2 L436.7,262.6 M563.2,238.2 L521.0,262.6 M99.4,603.4 L57.2,627.8 M942.7,603.4 L900.5,627.8 M689.7,262.6 L731.9,286.9 M563.2,238.2 L605.4,262.6 M394.5,238.2 L436.7,262.6 M268.0,262.6 L310.2,286.9 M816.2,676.5 L858.4,700.8 M774.0,700.8 L816.2,725.1 M605.4,749.5 L647.5,773.8 M352.4,749.5 L394.5,773.8 M141.5,676.5 L183.7,700.8 M183.7,700.8 L225.9,725.1"/>

<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.4" data-role="decor" d="M394.5,286.9 L352.4,311.3 M141.5,481.7 L99.4,506.0 M141.5,530.4 L99.4,554.7 M647.5,286.9 L605.4,311.3 M183.7,603.4 L141.5,627.8 M352.4,700.8 L310.2,725.1 M900.5,481.7 L858.4,506.0 M900.5,530.4 L858.4,554.7 M858.4,603.4 L816.2,627.8 M689.7,700.8 L647.5,725.1 M689.7,311.3 L731.9,335.6 M858.4,457.4 L900.5,481.7 M268.0,311.3 L310.2,335.6 M99.4,457.4 L141.5,481.7"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.5" data-role="decor" d="M352.4,311.3 L310.2,335.6 M478.9,286.9 L436.7,311.3 M563.2,286.9 L521.0,311.3 M689.7,311.3 L647.5,335.6 M268.0,652.1 L225.9,676.5 M436.7,700.8 L394.5,725.1 M605.4,700.8 L563.2,725.1 M774.0,652.1 L731.9,676.5 M478.9,286.9 L521.0,311.3 M816.2,579.1 L858.4,603.4 M141.5,579.1 L183.7,603.4"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.5" data-role="decor" d="M310.2,335.6 L268.0,360.0 M225.9,384.3 L183.7,408.7 M183.7,554.7 L141.5,579.1 M731.9,335.6 L689.7,360.0 M816.2,384.3 L774.0,408.7 M521.0,700.8 L478.9,725.1 M858.4,554.7 L816.2,579.1 M816.2,433.0 L858.4,457.4 M647.5,676.5 L689.7,700.8 M141.5,433.0 L183.7,457.4 M521.0,700.8 L563.2,725.1 M436.7,700.8 L478.9,725.1 M310.2,676.5 L352.4,700.8"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.5" data-role="decor" d="M268.0,360.0 L225.9,384.3 M183.7,457.4 L141.5,481.7 M774.0,360.0 L731.9,384.3 M858.4,457.4 L816.2,481.7 M605.4,311.3 L647.5,335.6 M816.2,530.4 L858.4,554.7 M352.4,311.3 L394.5,335.6 M774.0,603.4 L816.2,627.8 M141.5,530.4 L183.7,554.7 M183.7,603.4 L225.9,627.8"/>

<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.4" data-role="decor" d="M183.7,408.7 L141.5,433.0 M225.9,627.8 L183.7,652.1 M310.2,676.5 L268.0,700.8 M858.4,408.7 L816.2,433.0 M816.2,627.8 L774.0,652.1 M731.9,676.5 L689.7,700.8 M731.9,335.6 L774.0,360.0 M774.0,360.0 L816.2,384.3 M563.2,286.9 L605.4,311.3 M858.4,506.0 L900.5,530.4 M394.5,286.9 L436.7,311.3 M225.9,335.6 L268.0,360.0 M183.7,360.0 L225.9,384.3 M605.4,700.8 L647.5,725.1 M99.4,506.0 L141.5,530.4 M352.4,700.8 L394.5,725.1"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.4" data-role="decor" d="M141.5,433.0 L99.4,457.4 M900.5,433.0 L858.4,457.4 M478.9,725.1 L436.7,749.5 M563.2,725.1 L521.0,749.5 M816.2,384.3 L858.4,408.7 M858.4,554.7 L900.5,579.1 M774.0,652.1 L816.2,676.5 M731.9,676.5 L774.0,700.8 M141.5,384.3 L183.7,408.7 M478.9,725.1 L521.0,749.5 M99.4,554.7 L141.5,579.1 M183.7,652.1 L225.9,676.5 M225.9,676.5 L268.0,700.8"/>













<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.5" data-role="decor" d="M436.7,311.3 L394.5,335.6 M183.7,506.0 L141.5,530.4 M605.4,311.3 L563.2,335.6 M394.5,676.5 L352.4,700.8 M858.4,506.0 L816.2,530.4 M647.5,676.5 L605.4,700.8 M774.0,408.7 L816.2,433.0 M816.2,481.7 L858.4,506.0 M731.9,627.8 L774.0,652.1 M689.7,652.1 L731.9,676.5 M183.7,408.7 L225.9,433.0 M141.5,481.7 L183.7,506.0 M225.9,627.8 L268.0,652.1 M268.0,652.1 L310.2,676.5"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.5" data-role="decor" d="M394.5,335.6 L352.4,360.0 M647.5,335.6 L605.4,360.0 M310.2,627.8 L268.0,652.1 M731.9,627.8 L689.7,652.1 M774.0,457.4 L816.2,481.7 M774.0,554.7 L816.2,579.1 M183.7,457.4 L225.9,481.7 M478.9,676.5 L521.0,700.8 M183.7,554.7 L225.9,579.1"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.5" data-role="decor" d="M352.4,360.0 L310.2,384.3 M310.2,384.3 L268.0,408.7 M478.9,335.6 L436.7,360.0 M563.2,335.6 L521.0,360.0 M689.7,360.0 L647.5,384.3 M731.9,384.3 L689.7,408.7 M731.9,579.1 L774.0,603.4 M225.9,579.1 L268.0,603.4"/>

<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.5" data-role="decor" d="M268.0,408.7 L225.9,433.0 M225.9,481.7 L183.7,506.0 M225.9,530.4 L183.7,554.7 M774.0,408.7 L731.9,433.0 M816.2,481.7 L774.0,506.0 M816.2,530.4 L774.0,554.7 M563.2,335.6 L605.4,360.0 M774.0,506.0 L816.2,530.4 M394.5,335.6 L436.7,360.0 M605.4,652.1 L647.5,676.5 M183.7,506.0 L225.9,530.4 M352.4,652.1 L394.5,676.5"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.5" data-role="decor" d="M225.9,433.0 L183.7,457.4 M268.0,603.4 L225.9,627.8 M352.4,652.1 L310.2,676.5 M816.2,433.0 L774.0,457.4 M478.9,676.5 L436.7,700.8 M563.2,676.5 L521.0,700.8 M774.0,603.4 L731.9,627.8 M689.7,652.1 L647.5,676.5 M689.7,360.0 L731.9,384.3 M731.9,384.3 L774.0,408.7 M268.0,360.0 L310.2,384.3 M225.9,384.3 L268.0,408.7 M563.2,676.5 L605.4,700.8 M394.5,676.5 L436.7,700.8"/>













<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.5" data-role="decor" d="M521.0,311.3 L478.9,335.6 M225.9,579.1 L183.7,603.4 M816.2,579.1 L774.0,603.4 M647.5,335.6 L689.7,360.0 M521.0,311.3 L563.2,335.6 M436.7,311.3 L478.9,335.6 M310.2,335.6 L352.4,360.0"/>

<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.6" data-role="decor" d="M436.7,360.0 L394.5,384.3 M268.0,506.0 L225.9,530.4 M605.4,360.0 L563.2,384.3 M310.2,579.1 L268.0,603.4 M352.4,603.4 L310.2,627.8 M774.0,506.0 L731.9,530.4 M731.9,579.1 L689.7,603.4 M689.7,603.4 L647.5,627.8 M731.9,481.7 L774.0,506.0 M225.9,481.7 L268.0,506.0"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.6" data-role="decor" d="M394.5,384.3 L352.4,408.7 M352.4,408.7 L310.2,433.0 M647.5,384.3 L605.4,408.7 M689.7,408.7 L647.5,433.0 M478.9,627.8 L436.7,652.1 M563.2,627.8 L521.0,652.1 M689.7,554.7 L731.9,579.1 M268.0,554.7 L310.2,579.1"/>

<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.6" data-role="decor" d="M310.2,433.0 L268.0,457.4 M521.0,360.0 L478.9,384.3 M731.9,433.0 L689.7,457.4 M521.0,360.0 L563.2,384.3 M436.7,360.0 L478.9,384.3 M563.2,627.8 L605.4,652.1 M394.5,627.8 L436.7,652.1"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.6" data-role="decor" d="M268.0,457.4 L225.9,481.7 M394.5,627.8 L352.4,652.1 M774.0,457.4 L731.9,481.7 M647.5,627.8 L605.4,652.1 M647.5,384.3 L689.7,408.7 M689.7,408.7 L731.9,433.0 M731.9,530.4 L774.0,554.7 M310.2,384.3 L352.4,408.7 M268.0,408.7 L310.2,433.0 M225.9,530.4 L268.0,554.7"/>



<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.4" data-role="decor" d="M99.4,554.7 L57.2,579.1 M183.7,652.1 L141.5,676.5 M268.0,700.8 L225.9,725.1 M521.0,749.5 L478.9,773.8 M942.7,554.7 L900.5,579.1 M858.4,652.1 L816.2,676.5 M774.0,700.8 L731.9,725.1 M774.0,311.3 L816.2,335.6 M816.2,335.6 L858.4,360.0 M900.5,433.0 L942.7,457.4 M183.7,311.3 L225.9,335.6 M141.5,335.6 L183.7,360.0 M57.2,433.0 L99.4,457.4 M521.0,749.5 L563.2,773.8 M436.7,749.5 L478.9,773.8"/>











<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.6" data-role="decor" d="M478.9,384.3 L436.7,408.7 M563.2,384.3 L521.0,408.7 M436.7,603.4 L394.5,627.8 M605.4,603.4 L563.2,627.8 M605.4,408.7 L647.5,433.0 M647.5,433.0 L689.7,457.4 M352.4,408.7 L394.5,433.0 M310.2,433.0 L352.4,457.4"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.7" data-role="decor" d="M436.7,408.7 L394.5,433.0 M605.4,408.7 L563.2,433.0 M647.5,530.4 L689.7,554.7 M310.2,530.4 L352.4,554.7"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.7" data-role="decor" d="M394.5,433.0 L352.4,457.4 M352.4,506.0 L310.2,530.4 M647.5,433.0 L605.4,457.4 M689.7,506.0 L647.5,530.4 M647.5,481.7 L689.7,506.0 M563.2,579.1 L605.4,603.4 M310.2,481.7 L352.4,506.0 M394.5,579.1 L436.7,603.4"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.6" data-role="decor" d="M352.4,457.4 L310.2,481.7 M394.5,579.1 L352.4,603.4 M689.7,457.4 L647.5,481.7 M521.0,603.4 L478.9,627.8 M647.5,579.1 L605.4,603.4 M521.0,603.4 L563.2,627.8 M436.7,603.4 L478.9,627.8"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.6" data-role="decor" d="M310.2,481.7 L268.0,506.0 M731.9,481.7 L689.7,506.0 M563.2,384.3 L605.4,408.7 M689.7,506.0 L731.9,530.4 M394.5,384.3 L436.7,408.7 M268.0,506.0 L310.2,530.4"/>















<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.7" data-role="decor" d="M521.0,408.7 L478.9,433.0 M521.0,408.7 L563.2,433.0 M436.7,408.7 L478.9,433.0 M605.4,554.7 L647.5,579.1 M352.4,554.7 L394.5,579.1"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.7" data-role="decor" d="M478.9,433.0 L436.7,457.4 M563.2,433.0 L521.0,457.4"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.7" data-role="decor" d="M436.7,457.4 L394.5,481.7 M605.4,457.4 L563.2,481.7 M478.9,433.0 L521.0,457.4"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.7" data-role="decor" d="M394.5,481.7 L352.4,506.0 M436.7,554.7 L394.5,579.1 M647.5,481.7 L605.4,506.0 M605.4,554.7 L563.2,579.1 M605.4,506.0 L647.5,530.4 M352.4,506.0 L394.5,530.4"/>

<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.6" data-role="decor" d="M310.2,530.4 L268.0,554.7 M731.9,530.4 L689.7,554.7 M689.7,457.4 L731.9,481.7 M647.5,579.1 L689.7,603.4 M605.4,603.4 L647.5,627.8 M268.0,457.4 L310.2,481.7 M478.9,627.8 L521.0,652.1 M310.2,579.1 L352.4,603.4 M352.4,603.4 L394.5,627.8"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.6" data-role="decor" d="M268.0,554.7 L225.9,579.1 M521.0,652.1 L478.9,676.5 M774.0,554.7 L731.9,579.1 M605.4,360.0 L647.5,384.3 M352.4,360.0 L394.5,384.3 M521.0,652.1 L563.2,676.5 M436.7,652.1 L478.9,676.5"/>














<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.8" data-role="decor" d="M521.0,457.4 L478.9,481.7 M478.9,530.4 L436.7,554.7 M563.2,530.4 L521.0,554.7"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.8" data-role="decor" d="M478.9,481.7 L436.7,506.0 M563.2,481.7 L521.0,506.0 M478.9,530.4 L521.0,554.7"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.8" data-role="decor" d="M436.7,506.0 L394.5,530.4 M605.4,506.0 L563.2,530.4 M563.2,481.7 L605.4,506.0 M394.5,481.7 L436.7,506.0"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.7" data-role="decor" d="M394.5,530.4 L352.4,554.7 M647.5,530.4 L605.4,554.7 M563.2,433.0 L605.4,457.4 M605.4,457.4 L647.5,481.7 M394.5,433.0 L436.7,457.4 M352.4,457.4 L394.5,481.7 M478.9,579.1 L521.0,603.4"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.6" data-role="decor" d="M352.4,554.7 L310.2,579.1 M689.7,554.7 L647.5,579.1 M478.9,384.3 L521.0,408.7"/>
















<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.8" data-role="decor" d="M521.0,506.0 L478.9,530.4"/>




















<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.7" data-role="decor" d="M521.0,554.7 L478.9,579.1"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.7" data-role="decor" d="M478.9,579.1 L436.7,603.4 M563.2,579.1 L521.0,603.4"/>





















<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.5" data-role="decor" d="M436.7,652.1 L394.5,676.5 M605.4,652.1 L563.2,676.5 M731.9,433.0 L774.0,457.4 M478.9,335.6 L521.0,360.0 M689.7,603.4 L731.9,627.8 M647.5,627.8 L689.7,652.1 M225.9,433.0 L268.0,457.4 M268.0,603.4 L310.2,627.8 M310.2,627.8 L352.4,652.1"/>




































































































































































<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.1" data-role="decor" d="M563.2,968.6 L521.0,992.9 M478.9,968.6 L521.0,992.9"/>







































































































































































































<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.8" data-role="decor" d="M521.0,457.4 L563.2,481.7 M436.7,457.4 L478.9,481.7"/>




















<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.8" data-role="decor" d="M478.9,481.7 L521.0,506.0"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.8" data-role="decor" d="M521.0,506.0 L563.2,530.4 M436.7,506.0 L478.9,530.4"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.7" data-role="decor" d="M563.2,530.4 L605.4,554.7 M521.0,554.7 L563.2,579.1 M394.5,530.4 L436.7,554.7 M436.7,554.7 L478.9,579.1"/>


























































































































































































































<path class="f-surface-2 s-surface-2" d="M556.2,700.8 L545.9,705.4 L545.9,725.6 L556.2,721.1 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M545.9,705.4 L533.9,708.2 L533.9,728.5 L545.9,725.6 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M533.9,708.2 L521.0,709.2 L521.0,729.5 L533.9,728.5 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M521.0,709.2 L508.2,708.2 L508.2,728.5 L521.0,729.5 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-1 s-surface-1" d="M508.2,708.2 L496.2,705.4 L496.2,725.6 L508.2,728.5 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-1 s-surface-1" d="M496.2,705.4 L485.9,700.8 L485.9,721.1 L496.2,725.6 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-1 s-surface-1" d="M485.9,700.8 L134.5,497.9 L134.5,518.2 L485.9,721.1 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-1 s-surface-1" d="M134.5,497.9 L126.6,492.0 L126.6,512.3 L134.5,518.2 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-1 s-surface-1" d="M126.6,492.0 L121.6,485.1 L121.6,505.4 L126.6,512.3 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-1 s-surface-1" d="M121.6,485.1 L120.0,477.6 L120.0,497.9 L121.6,505.4 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M880.0,502.0 L878.3,509.4 L878.3,529.7 L880.0,522.3 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M878.3,509.4 L873.3,516.3 L873.3,536.6 L878.3,529.7 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M873.3,516.3 L865.4,522.3 L865.4,542.6 L873.3,536.6 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M865.4,522.3 L556.2,700.8 L556.2,721.1 L865.4,542.6 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M556.2,721.1 L545.9,725.6" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M545.9,725.6 L533.9,728.5" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M533.9,728.5 L521.0,729.5" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M521.0,729.5 L508.2,728.5" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M508.2,728.5 L496.2,725.6" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M496.2,725.6 L485.9,721.1" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M485.9,721.1 L134.5,518.2" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M134.5,518.2 L126.6,512.3" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M126.6,512.3 L121.6,505.4" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M121.6,505.4 L120.0,497.9" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M880.0,522.3 L878.3,529.7" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M878.3,529.7 L873.3,536.6" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M873.3,536.6 L865.4,542.6" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M865.4,542.6 L556.2,721.1" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M120.0,497.9 L120.0,477.6" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M880.0,522.3 L880.0,502.0" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-0 s-ink" d="M556.2,700.8 L545.9,705.4 L533.9,708.2 L521.0,709.2 L508.2,708.2 L496.2,705.4 L485.9,700.8 L134.5,497.9 L126.6,492.0 L121.6,485.1 L120.0,477.6 L121.6,470.2 L126.6,463.3 L134.5,457.4 L443.7,278.8 L454.0,274.3 L466.0,271.4 L478.9,270.4 L491.7,271.4 L503.7,274.3 L514.0,278.8 L865.4,481.7 L873.3,487.6 L878.3,494.6 L880.0,502.0 L878.3,509.4 L873.3,516.3 L865.4,522.3 Z" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-grid" d="M696.7,602.6 L427.9,644.2 L231.2,530.6 L303.2,375.4 L572.0,333.8 L768.8,447.4 Z" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2 3"/>
<path class="s-mute" d="M500.0,489.0 L552.7,602.6" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2 2.5"/>
<path class="s-mute" d="M500.0,489.0 L355.9,572.2" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2 2.5"/>
<path class="s-mute" d="M500.0,489.0 L303.2,458.6" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2 2.5"/>
<path class="s-mute" d="M500.0,489.0 L447.2,375.4" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2 2.5"/>
<path class="s-mute" d="M500.0,489.0 L644.0,405.8" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2 2.5"/>
<path class="s-mute" d="M500.0,489.0 L696.8,519.4" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2 2.5"/>
<path class="f-surface-2 s-surface-2" d="M489.4,372.1 L431.8,381.0 L431.8,409.4 L489.4,400.5 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-1 s-surface-1" d="M431.8,381.0 L389.6,356.7 L389.6,385.1 L431.8,409.4 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M504.8,338.9 L489.4,372.1 L489.4,400.5 L504.8,367.3 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M489.4,400.5 L431.8,409.4" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M431.8,409.4 L389.6,385.1" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M504.8,367.3 L489.4,400.5" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M489.4,400.5 L489.4,372.1" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M431.8,409.4 L431.8,381.0" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M389.6,385.1 L389.6,356.7" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M504.8,367.3 L504.8,338.9" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-0 s-ink" d="M489.4,372.1 L431.8,381.0 L389.6,356.7 L405.1,323.4 L462.7,314.5 L504.8,338.9 Z" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M471.8,323.4 L447.2,337.6 L447.2,362.0 L471.8,347.8 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-1 s-surface-1" d="M447.2,337.6 L422.6,323.4 L422.6,347.8 L447.2,362.0 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M471.8,347.8 L447.2,362.0" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M447.2,362.0 L422.6,347.8" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M471.8,347.8 L471.8,323.4" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M447.2,362.0 L447.2,337.6" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M422.6,347.8 L422.6,323.4" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-0 s-ink" d="M447.2,309.2 L471.8,323.4 L447.2,337.6 L422.6,323.4 Z" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-graphite" d="M496.4,370.1 L461.3,390.4" fill="none" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M686.2,402.6 L628.6,411.5 L628.6,439.9 L686.2,431.0 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-1 s-surface-1" d="M628.6,411.5 L586.4,387.1 L586.4,415.5 L628.6,439.9 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M701.6,369.3 L686.2,402.6 L686.2,431.0 L701.6,397.7 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M686.2,431.0 L628.6,439.9" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M628.6,439.9 L586.4,415.5" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M701.6,397.7 L686.2,431.0" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M686.2,431.0 L686.2,402.6" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M628.6,439.9 L628.6,411.5" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M586.4,415.5 L586.4,387.1" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M701.6,397.7 L701.6,369.3" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-0 s-ink" d="M686.2,402.6 L628.6,411.5 L586.4,387.1 L601.9,353.9 L659.5,345.0 L701.6,369.3 Z" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-0 s-ink" d="M658.1,386.3 L653.0,388.5 L647.1,389.6 L640.9,389.6 L635.0,388.5 L630.0,386.3 L626.3,383.4 L624.4,380.0 L624.4,376.4 L626.3,373.0 L630.0,370.1 L635.0,368.0 L640.9,366.9 L647.1,366.9 L653.0,368.0 L658.1,370.1 L661.7,373.0 L663.7,376.4 L663.7,380.0 L661.7,383.4 Z" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-graphite" d="M693.2,400.5 L658.1,420.8" fill="none" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M345.3,455.3 L287.7,464.2 L287.7,492.6 L345.3,483.7 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-1 s-surface-1" d="M287.7,464.2 L245.6,439.9 L245.6,468.3 L287.7,492.6 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M360.8,422.1 L345.3,455.3 L345.3,483.7 L360.8,450.5 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M345.3,483.7 L287.7,492.6" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M287.7,492.6 L245.6,468.3" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M360.8,450.5 L345.3,483.7" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M345.3,483.7 L345.3,455.3" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M287.7,492.6 L287.7,464.2" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M245.6,468.3 L245.6,439.9" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M360.8,450.5 L360.8,422.1" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-0 s-ink" d="M345.3,455.3 L287.7,464.2 L245.6,439.9 L261.0,406.6 L318.6,397.7 L360.8,422.1 Z" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M327.7,406.6 L303.2,420.8 L303.2,445.2 L327.7,431.0 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-1 s-surface-1" d="M303.2,420.8 L278.6,406.6 L278.6,431.0 L303.2,445.2 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M327.7,431.0 L303.2,445.2" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M303.2,445.2 L278.6,431.0" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M327.7,431.0 L327.7,406.6" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M303.2,445.2 L303.2,420.8" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M278.6,431.0 L278.6,406.6" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-0 s-ink" d="M303.2,392.4 L327.7,406.6 L303.2,420.8 L278.6,406.6 Z" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-graphite" d="M352.3,453.3 L317.2,473.6" fill="none" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M570.2,457.4 L474.2,472.2 L474.2,545.2 L570.2,530.4 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-1 s-surface-1" d="M474.2,472.2 L404.0,431.6 L404.0,504.7 L474.2,545.2 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M596.0,401.9 L570.2,457.4 L570.2,530.4 L596.0,475.0 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M570.2,530.4 L474.2,545.2" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M474.2,545.2 L404.0,504.7" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M596.0,475.0 L570.2,530.4" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M570.2,530.4 L570.2,457.4" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M474.2,545.2 L474.2,472.2" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M404.0,504.7 L404.0,431.6" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M596.0,475.0 L596.0,401.9" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-accent-tint s-ink" d="M570.2,457.4 L474.2,472.2 L404.0,431.6 L429.7,376.2 L525.7,361.3 L596.0,401.9 Z" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-0 s-ink" d="M542.1,441.1 L534.2,445.0 L525.2,448.0 L515.4,450.0 L505.2,451.1 L494.8,451.1 L484.5,450.0 L474.8,448.0 L465.8,445.0 L457.8,441.1 L451.1,436.5 L445.9,431.3 L442.4,425.7 L440.5,419.8 L440.5,413.8 L442.4,407.9 L445.9,402.2 L451.1,397.0 L457.8,392.4 L465.8,388.6 L474.8,385.6 L484.5,383.5 L494.8,382.5 L505.2,382.5 L515.4,383.5 L525.2,385.6 L534.2,388.6 L542.1,392.4 L548.8,397.0 L554.0,402.2 L557.6,407.9 L559.4,413.8 L559.4,419.8 L557.6,425.7 L554.0,431.3 L548.8,436.5 Z" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-accent" d="M500.0,416.8 L542.1,441.1" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-accent" d="M500.0,416.8 L493.3,451.0" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-accent" d="M500.0,416.8 L449.5,435.1" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-accent" d="M500.0,416.8 L443.7,405.4" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-accent" d="M500.0,416.8 L480.3,384.3" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-accent" d="M500.0,416.8 L531.7,387.6" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-accent" d="M500.0,416.8 L559.2,412.9" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-accent s-accent" d="M509.1,422.1 L504.2,423.8 L498.5,424.2 L493.1,423.1 L489.0,420.7 L487.1,417.6 L487.8,414.3 L490.8,411.5 L495.7,409.7 L501.4,409.4 L506.8,410.5 L510.9,412.8 L512.8,415.9 L512.2,419.2 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M738.9,516.2 L681.3,525.1 L681.3,553.5 L738.9,544.6 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-1 s-surface-1" d="M681.3,525.1 L639.2,500.8 L639.2,529.2 L681.3,553.5 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M754.4,482.9 L738.9,516.2 L738.9,544.6 L754.4,511.3 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M738.9,544.6 L681.3,553.5" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M681.3,553.5 L639.2,529.2" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M754.4,511.3 L738.9,544.6" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M738.9,544.6 L738.9,516.2" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M681.3,553.5 L681.3,525.1" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M639.2,529.2 L639.2,500.8" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M754.4,511.3 L754.4,482.9" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-0 s-ink" d="M738.9,516.2 L681.3,525.1 L639.2,500.8 L654.6,467.5 L712.2,458.6 L754.4,482.9 Z" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-accent s-accent" d="M710.8,500.0 L705.8,502.1 L699.9,503.2 L693.6,503.2 L687.7,502.1 L682.7,500.0 L679.0,497.1 L677.1,493.6 L677.1,490.1 L679.0,486.6 L682.7,483.7 L687.7,481.6 L693.6,480.5 L699.9,480.5 L705.8,481.6 L710.8,483.7 L714.5,486.6 L716.4,490.1 L716.4,493.6 L714.5,497.1 Z" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-graphite" d="M746.0,514.2 L710.8,534.5" fill="none" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M398.1,568.9 L340.5,577.8 L340.5,606.2 L398.1,597.3 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-1 s-surface-1" d="M340.5,577.8 L298.3,553.5 L298.3,581.9 L340.5,606.2 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M413.5,535.7 L398.1,568.9 L398.1,597.3 L413.5,564.1 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M398.1,597.3 L340.5,606.2" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M340.5,606.2 L298.3,581.9" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M413.5,564.1 L398.1,597.3" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M398.1,597.3 L398.1,568.9" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M340.5,606.2 L340.5,577.8" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M298.3,581.9 L298.3,553.5" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M413.5,564.1 L413.5,535.7" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-0 s-ink" d="M398.1,568.9 L340.5,577.8 L298.3,553.5 L313.7,520.2 L371.3,511.3 L413.5,535.7 Z" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-0 s-ink" d="M369.9,552.7 L364.9,554.8 L359.0,555.9 L352.8,555.9 L346.9,554.8 L341.8,552.7 L338.2,549.8 L336.3,546.4 L336.3,542.8 L338.2,539.4 L341.8,536.5 L346.9,534.4 L352.8,533.3 L359.0,533.3 L364.9,534.4 L369.9,536.5 L373.6,539.4 L375.5,542.8 L375.5,546.4 L373.6,549.8 Z" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-graphite" d="M405.1,566.9 L369.9,587.2" fill="none" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M594.9,599.4 L537.3,608.3 L537.3,636.7 L594.9,627.8 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-1 s-surface-1" d="M537.3,608.3 L495.1,583.9 L495.1,612.3 L537.3,636.7 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M610.3,566.1 L594.9,599.4 L594.9,627.8 L610.3,594.5 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M594.9,627.8 L537.3,636.7" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M537.3,636.7 L495.1,612.3" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M610.3,594.5 L594.9,627.8" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M594.9,627.8 L594.9,599.4" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M537.3,636.7 L537.3,608.3" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M495.1,612.3 L495.1,583.9" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M610.3,594.5 L610.3,566.1" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-0 s-ink" d="M594.9,599.4 L537.3,608.3 L495.1,583.9 L510.5,550.7 L568.1,541.8 L610.3,566.1 Z" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M577.3,550.7 L552.7,564.9 L552.7,589.2 L577.3,575.0 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-1 s-surface-1" d="M552.7,564.9 L528.1,550.7 L528.1,575.0 L552.7,589.2 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M577.3,575.0 L552.7,589.2" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M552.7,589.2 L528.1,575.0" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M577.3,575.0 L577.3,550.7" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M552.7,589.2 L552.7,564.9" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M528.1,575.0 L528.1,550.7" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-0 s-ink" d="M552.7,536.5 L577.3,550.7 L552.7,564.9 L528.1,550.7 Z" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-graphite" d="M601.9,597.3 L566.7,617.6" fill="none" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/></g>`

export function LiniqoKubernetesClusterNodes(props: Omit<IllustrationProps, "art" | "svg" | "label"> & { label?: string }) {
  return <Illustration art={art} label="Kubernetes cluster nodes" {...props} />
}
