import { Illustration, type IllustrationProps } from "@/components/liniqo/illustration"

const art = `<g fill="none" stroke-linejoin="round" stroke-linecap="round"><path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.1" data-role="decor" d="M373.4,102.4 L334.5,124.9"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.1" data-role="decor" d="M334.5,124.9 L295.6,147.4 M-288.2,484.5 L-327.2,507.0 M684.9,1046.4 L645.9,1068.8 M-327.2,507.0 L-288.2,529.4"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.1" data-role="decor" d="M295.6,147.4 L256.7,169.9 M-249.3,462.0 L-288.2,484.5 M1307.7,641.8 L1268.8,664.3 M723.8,1023.9 L684.9,1046.4 M412.4,124.9 L451.3,147.4 M1268.8,619.3 L1307.7,641.8 M1268.8,664.3 L1307.7,686.8 M-288.2,484.5 L-249.3,507.0"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.2" data-role="decor" d="M256.7,169.9 L217.7,192.3 M-210.4,439.5 L-249.3,462.0 M373.4,147.4 L334.5,169.9 M1268.8,664.3 L1229.8,686.8 M645.9,1023.9 L607.0,1046.4 M762.7,1001.4 L723.8,1023.9 M373.4,147.4 L412.4,169.9 M1229.8,686.8 L1268.8,709.2 M568.1,1023.9 L607.0,1046.4"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.2" data-role="decor" d="M217.7,192.3 L178.8,214.8 M334.5,169.9 L295.6,192.3 M-210.4,529.4 L-249.3,551.9 M684.9,1001.4 L645.9,1023.9 M1190.9,754.2 L1152.0,776.7 M801.6,978.9 L762.7,1001.4 M1190.9,709.2 L1229.8,731.7 M-210.4,439.5 L-171.4,462.0 M-249.3,507.0 L-210.4,529.4 M607.0,1001.4 L645.9,1023.9"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.2" data-role="decor" d="M178.8,214.8 L139.9,237.3 M-132.5,394.6 L-171.4,417.1 M-171.4,462.0 L-210.4,484.5 M412.4,169.9 L373.4,192.3 M607.0,1001.4 L568.1,1023.9 M1229.8,686.8 L1190.9,709.2 M840.6,956.5 L801.6,978.9 M412.4,169.9 L451.3,192.3 M334.5,169.9 L373.4,192.3 M1190.9,664.3 L1229.8,686.8 M217.7,192.3 L256.7,214.8 M723.8,978.9 L762.7,1001.4 M-249.3,551.9 L-210.4,574.4 M529.2,1001.4 L568.1,1023.9"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.2" data-role="decor" d="M139.9,237.3 L101.0,259.8 M-93.6,372.1 L-132.5,394.6 M295.6,192.3 L256.7,214.8 M490.2,169.9 L451.3,192.3 M1229.8,596.9 L1190.9,619.3 M1229.8,641.8 L1190.9,664.3 M723.8,978.9 L684.9,1001.4 M1152.0,776.7 L1113.1,799.1 M490.2,169.9 L529.2,192.3 M1190.9,574.4 L1229.8,596.9 M1190.9,619.3 L1229.8,641.8 M1152.0,731.7 L1190.9,754.2 M-171.4,417.1 L-132.5,439.5 M-210.4,484.5 L-171.4,507.0"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.2" data-role="decor" d="M101.0,259.8 L62.0,282.2 M62.0,282.2 L23.1,304.7 M-15.7,327.2 L-54.7,349.6 M-54.7,349.6 L-93.6,372.1 M-132.5,439.5 L-171.4,462.0 M-171.4,507.0 L-210.4,529.4 M645.9,978.9 L607.0,1001.4 M1190.9,709.2 L1152.0,731.7 M1113.1,799.1 L1074.1,821.6 M879.5,934.0 L840.6,956.5 M295.6,192.3 L334.5,214.8 M1152.0,686.8 L1190.9,709.2 M178.8,214.8 L217.7,237.3 M1113.1,754.2 L1152.0,776.7 M-132.5,394.6 L-93.6,417.1 M762.7,956.5 L801.6,978.9 M645.9,978.9 L684.9,1001.4 M-210.4,529.4 L-171.4,551.9"/>

<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.2" data-role="decor" d="M23.1,304.7 L-15.7,327.2 M256.7,214.8 L217.7,237.3 M373.4,192.3 L334.5,214.8 M451.3,192.3 L412.4,214.8 M-171.4,551.9 L-210.4,574.4 M568.1,978.9 L529.2,1001.4 M1190.9,664.3 L1152.0,686.8 M1152.0,731.7 L1113.1,754.2 M762.7,956.5 L723.8,978.9 M1074.1,821.6 L1035.2,844.1 M1035.2,844.1 L996.3,866.6 M996.3,866.6 L957.3,889.0 M957.3,889.0 L918.4,911.5 M918.4,911.5 L879.5,934.0 M373.4,192.3 L412.4,214.8 M139.9,237.3 L178.8,259.8 M801.6,934.0 L840.6,956.5 M-171.4,462.0 L-132.5,484.5 M568.1,978.9 L607.0,1001.4 M-210.4,574.4 L-171.4,596.9 M490.2,978.9 L529.2,1001.4"/>




<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.2" data-role="decor" d="M-171.4,417.1 L-210.4,439.5 M-210.4,484.5 L-249.3,507.0 M451.3,147.4 L412.4,169.9 M1268.8,619.3 L1229.8,641.8 M1229.8,731.7 L1190.9,754.2 M451.3,147.4 L490.2,169.9 M1229.8,596.9 L1268.8,619.3 M1229.8,641.8 L1268.8,664.3 M256.7,169.9 L295.6,192.3 M-249.3,462.0 L-210.4,484.5 M684.9,1001.4 L723.8,1023.9"/>



<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.1" data-role="decor" d="M412.4,124.9 L373.4,147.4 M1307.7,686.8 L1268.8,709.2 M334.5,124.9 L373.4,147.4 M607.0,1046.4 L645.9,1068.8"/>




<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.2" data-role="decor" d="M217.7,237.3 L178.8,259.8 M-93.6,417.1 L-132.5,439.5 M-132.5,484.5 L-171.4,507.0 M529.2,192.3 L490.2,214.8 M1190.9,574.4 L1152.0,596.9 M1190.9,619.3 L1152.0,641.8 M801.6,934.0 L762.7,956.5 M529.2,192.3 L568.1,214.8 M1152.0,551.9 L1190.9,574.4 M451.3,192.3 L490.2,214.8 M1152.0,596.9 L1190.9,619.3 M1152.0,641.8 L1190.9,664.3 M256.7,214.8 L295.6,237.3 M1113.1,709.2 L1152.0,731.7 M1074.1,776.7 L1113.1,799.1 M101.0,259.8 L139.9,282.2 M62.0,282.2 L101.0,304.7 M-54.7,349.6 L-15.7,372.1 M-93.6,372.1 L-54.7,394.6 M840.6,911.5 L879.5,934.0 M684.9,956.5 L723.8,978.9"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.2" data-role="decor" d="M178.8,259.8 L139.9,282.2 M-54.7,394.6 L-93.6,417.1 M334.5,214.8 L295.6,237.3 M-132.5,529.4 L-171.4,551.9 M1152.0,686.8 L1113.1,709.2 M684.9,956.5 L645.9,978.9 M1113.1,754.2 L1074.1,776.7 M1035.2,799.1 L1074.1,821.6 M996.3,821.6 L1035.2,844.1 M23.1,304.7 L62.0,327.2 M957.3,844.1 L996.3,866.6 M-15.7,327.2 L23.1,349.6 M918.4,866.6 L957.3,889.0 M879.5,889.0 L918.4,911.5 M-132.5,439.5 L-93.6,462.0 M-171.4,507.0 L-132.5,529.4 M607.0,956.5 L645.9,978.9"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.3" data-role="decor" d="M139.9,282.2 L101.0,304.7 M-15.7,372.1 L-54.7,394.6 M-93.6,462.0 L-132.5,484.5 M412.4,214.8 L373.4,237.3 M-132.5,574.4 L-171.4,596.9 M529.2,956.5 L490.2,978.9 M607.0,956.5 L568.1,978.9 M1074.1,776.7 L1035.2,799.1 M840.6,911.5 L801.6,934.0 M568.1,214.8 L607.0,237.3 M334.5,214.8 L373.4,237.3 M1113.1,664.3 L1152.0,686.8 M217.7,237.3 L256.7,259.8 M1074.1,731.7 L1113.1,754.2 M723.8,934.0 L762.7,956.5 M-171.4,551.9 L-132.5,574.4 M529.2,956.5 L568.1,978.9 M-171.4,596.9 L-132.5,619.3 M451.3,956.5 L490.2,978.9"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.3" data-role="decor" d="M101.0,304.7 L62.0,327.2 M62.0,327.2 L23.1,349.6 M23.1,349.6 L-15.7,372.1 M295.6,237.3 L256.7,259.8 M490.2,214.8 L451.3,237.3 M568.1,214.8 L529.2,237.3 M1152.0,551.9 L1113.1,574.4 M1152.0,596.9 L1113.1,619.3 M1152.0,641.8 L1113.1,664.3 M1113.1,709.2 L1074.1,731.7 M723.8,934.0 L684.9,956.5 M1035.2,799.1 L996.3,821.6 M918.4,866.6 L879.5,889.0 M879.5,889.0 L840.6,911.5 M1113.1,529.4 L1152.0,551.9 M490.2,214.8 L529.2,237.3 M1113.1,574.4 L1152.0,596.9 M412.4,214.8 L451.3,237.3 M1113.1,619.3 L1152.0,641.8 M178.8,259.8 L217.7,282.2 M-93.6,417.1 L-54.7,439.5 M762.7,911.5 L801.6,934.0 M-132.5,484.5 L-93.6,507.0"/>








<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.2" data-role="decor" d="M-249.3,507.0 L-288.2,529.4 M1268.8,709.2 L1229.8,731.7 M295.6,147.4 L334.5,169.9 M645.9,1023.9 L684.9,1046.4 M-288.2,529.4 L-249.3,551.9"/>





<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.3" data-role="decor" d="M256.7,259.8 L217.7,282.2 M-54.7,439.5 L-93.6,462.0 M-93.6,507.0 L-132.5,529.4 M645.9,934.0 L607.0,956.5 M996.3,821.6 L957.3,844.1 M957.3,844.1 L918.4,866.6 M295.6,237.3 L334.5,259.8 M1074.1,686.8 L1113.1,709.2 M1035.2,754.2 L1074.1,776.7 M139.9,282.2 L178.8,304.7 M-54.7,394.6 L-15.7,417.1 M801.6,889.0 L840.6,911.5 M645.9,934.0 L684.9,956.5 M-132.5,529.4 L-93.6,551.9"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.3" data-role="decor" d="M217.7,282.2 L178.8,304.7 M23.1,394.6 L-15.7,417.1 M-54.7,484.5 L-93.6,507.0 M451.3,237.3 L412.4,259.8 M529.2,237.3 L490.2,259.8 M1113.1,529.4 L1074.1,551.9 M1113.1,619.3 L1074.1,641.8 M1035.2,754.2 L996.3,776.7 M801.6,889.0 L762.7,911.5 M529.2,237.3 L568.1,259.8 M1074.1,551.9 L1113.1,574.4 M451.3,237.3 L490.2,259.8 M1074.1,596.9 L1113.1,619.3 M1074.1,641.8 L1113.1,664.3 M256.7,259.8 L295.6,282.2 M1035.2,709.2 L1074.1,731.7 M957.3,799.1 L996.3,821.6 M918.4,821.6 L957.3,844.1 M879.5,844.1 L918.4,866.6 M684.9,911.5 L723.8,934.0"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.3" data-role="decor" d="M178.8,304.7 L139.9,327.2 M139.9,327.2 L101.0,349.6 M101.0,349.6 L62.0,372.1 M62.0,372.1 L23.1,394.6 M334.5,259.8 L295.6,282.2 M1113.1,574.4 L1074.1,596.9 M1074.1,686.8 L1035.2,709.2 M684.9,911.5 L645.9,934.0 M996.3,776.7 L957.3,799.1 M840.6,866.6 L801.6,889.0 M645.9,259.8 L684.9,282.2 M217.7,282.2 L256.7,304.7 M-54.7,439.5 L-15.7,462.0 M723.8,889.0 L762.7,911.5 M-93.6,507.0 L-54.7,529.4 M-93.6,641.8 L-54.7,664.3"/>




<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.3" data-role="decor" d="M-15.7,417.1 L-54.7,439.5 M373.4,237.3 L334.5,259.8 M-93.6,551.9 L-132.5,574.4 M-93.6,596.9 L-132.5,619.3 M607.0,237.3 L568.1,259.8 M490.2,934.0 L451.3,956.5 M568.1,934.0 L529.2,956.5 M1113.1,664.3 L1074.1,686.8 M1074.1,731.7 L1035.2,754.2 M762.7,911.5 L723.8,934.0 M607.0,237.3 L645.9,259.8 M1074.1,507.0 L1113.1,529.4 M373.4,237.3 L412.4,259.8 M996.3,776.7 L1035.2,799.1 M101.0,304.7 L139.9,327.2 M62.0,327.2 L101.0,349.6 M23.1,349.6 L62.0,372.1 M-15.7,372.1 L23.1,394.6 M840.6,866.6 L879.5,889.0 M-93.6,462.0 L-54.7,484.5 M568.1,934.0 L607.0,956.5 M-132.5,574.4 L-93.6,596.9 M490.2,934.0 L529.2,956.5 M-132.5,619.3 L-93.6,641.8 M412.4,934.0 L451.3,956.5"/>










<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.3" data-role="decor" d="M295.6,282.2 L256.7,304.7 M490.2,259.8 L451.3,282.2 M568.1,259.8 L529.2,282.2 M529.2,911.5 L490.2,934.0 M1074.1,641.8 L1035.2,664.3 M1035.2,709.2 L996.3,731.7 M723.8,889.0 L684.9,911.5 M684.9,282.2 L723.8,304.7 M568.1,259.8 L607.0,282.2 M1035.2,529.4 L1074.1,551.9 M490.2,259.8 L529.2,282.2 M412.4,259.8 L451.3,282.2 M1035.2,619.3 L1074.1,641.8 M178.8,304.7 L217.7,327.2 M957.3,754.2 L996.3,776.7 M139.9,327.2 L178.8,349.6 M23.1,394.6 L62.0,417.1 M762.7,866.6 L801.6,889.0 M-54.7,484.5 L-15.7,507.0 M529.2,911.5 L568.1,934.0 M451.3,911.5 L490.2,934.0"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.3" data-role="decor" d="M256.7,304.7 L217.7,327.2 M23.1,439.5 L-15.7,462.0 M-15.7,507.0 L-54.7,529.4 M684.9,282.2 L645.9,304.7 M1074.1,551.9 L1035.2,574.4 M1074.1,596.9 L1035.2,619.3 M762.7,866.6 L723.8,889.0 M996.3,462.0 L1035.2,484.5 M1035.2,574.4 L1074.1,596.9 M295.6,282.2 L334.5,304.7 M918.4,776.7 L957.3,799.1 M101.0,349.6 L139.9,372.1 M879.5,799.1 L918.4,821.6 M62.0,372.1 L101.0,394.6 M840.6,821.6 L879.5,844.1 M801.6,844.1 L840.6,866.6 M645.9,889.0 L684.9,911.5 M-54.7,664.3 L-15.7,686.8 M334.5,889.0 L373.4,911.5"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.3" data-role="decor" d="M217.7,327.2 L178.8,349.6 M62.0,417.1 L23.1,439.5 M373.4,282.2 L334.5,304.7 M-15.7,551.9 L-54.7,574.4 M-15.7,596.9 L-54.7,619.3 M-15.7,641.8 L-54.7,664.3 M1035.2,484.5 L996.3,507.0 M412.4,889.0 L373.4,911.5 M1035.2,664.3 L996.3,686.8 M645.9,889.0 L607.0,911.5 M996.3,731.7 L957.3,754.2 M723.8,304.7 L762.7,327.2 M957.3,439.5 L996.3,462.0 M607.0,282.2 L645.9,304.7 M996.3,686.8 L1035.2,709.2 M-15.7,462.0 L23.1,484.5 M-54.7,529.4 L-15.7,551.9 M568.1,889.0 L607.0,911.5 M-54.7,574.4 L-15.7,596.9 M-54.7,619.3 L-15.7,641.8"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.4" data-role="decor" d="M178.8,349.6 L139.9,372.1 M139.9,372.1 L101.0,394.6 M101.0,394.6 L62.0,417.1 M23.1,484.5 L-15.7,507.0 M451.3,282.2 L412.4,304.7 M607.0,282.2 L568.1,304.7 M723.8,304.7 L684.9,327.2 M1035.2,529.4 L996.3,551.9 M490.2,889.0 L451.3,911.5 M568.1,889.0 L529.2,911.5 M957.3,754.2 L918.4,776.7 M801.6,844.1 L762.7,866.6 M762.7,327.2 L801.6,349.6 M918.4,417.1 L957.3,439.5 M996.3,507.0 L1035.2,529.4 M529.2,282.2 L568.1,304.7 M451.3,282.2 L490.2,304.7 M373.4,282.2 L412.4,304.7 M996.3,641.8 L1035.2,664.3 M256.7,304.7 L295.6,327.2 M957.3,709.2 L996.3,731.7 M684.9,866.6 L723.8,889.0 M490.2,889.0 L529.2,911.5 M412.4,889.0 L451.3,911.5 M-15.7,686.8 L23.1,709.2 M295.6,866.6 L334.5,889.0"/>




<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.3" data-role="decor" d="M-15.7,462.0 L-54.7,484.5 M412.4,259.8 L373.4,282.2 M-54.7,529.4 L-93.6,551.9 M-54.7,574.4 L-93.6,596.9 M-54.7,619.3 L-93.6,641.8 M645.9,259.8 L607.0,282.2 M1074.1,507.0 L1035.2,529.4 M451.3,911.5 L412.4,934.0 M607.0,911.5 L568.1,934.0 M957.3,799.1 L918.4,821.6 M918.4,821.6 L879.5,844.1 M879.5,844.1 L840.6,866.6 M1035.2,484.5 L1074.1,507.0 M334.5,259.8 L373.4,282.2 M1035.2,664.3 L1074.1,686.8 M996.3,731.7 L1035.2,754.2 M-15.7,417.1 L23.1,439.5 M607.0,911.5 L645.9,934.0 M-93.6,551.9 L-54.7,574.4 M-93.6,596.9 L-54.7,619.3 M373.4,911.5 L412.4,934.0"/>









<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.4" data-role="decor" d="M334.5,304.7 L295.6,327.2 M529.2,282.2 L490.2,304.7 M23.1,664.3 L-15.7,686.8 M996.3,462.0 L957.3,484.5 M373.4,866.6 L334.5,889.0 M1035.2,574.4 L996.3,596.9 M1035.2,619.3 L996.3,641.8 M684.9,866.6 L645.9,889.0 M918.4,776.7 L879.5,799.1 M879.5,799.1 L840.6,821.6 M840.6,821.6 L801.6,844.1 M801.6,349.6 L840.6,372.1 M840.6,372.1 L879.5,394.6 M879.5,394.6 L918.4,417.1 M996.3,551.9 L1035.2,574.4 M996.3,596.9 L1035.2,619.3 M217.7,327.2 L256.7,349.6 M23.1,439.5 L62.0,462.0 M723.8,844.1 L762.7,866.6 M-15.7,507.0 L23.1,529.4"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.4" data-role="decor" d="M295.6,327.2 L256.7,349.6 M412.4,304.7 L373.4,327.2 M23.1,574.4 L-15.7,596.9 M62.0,686.8 L23.1,709.2 M801.6,349.6 L762.7,372.1 M918.4,417.1 L879.5,439.5 M996.3,507.0 L957.3,529.4 M451.3,866.6 L412.4,889.0 M529.2,866.6 L490.2,889.0 M607.0,866.6 L568.1,889.0 M957.3,709.2 L918.4,731.7 M723.8,844.1 L684.9,866.6 M684.9,327.2 L723.8,349.6 M568.1,304.7 L607.0,327.2 M412.4,304.7 L451.3,327.2 M957.3,664.3 L996.3,686.8 M879.5,754.2 L918.4,776.7 M840.6,776.7 L879.5,799.1 M801.6,799.1 L840.6,821.6 M23.1,484.5 L62.0,507.0 M529.2,866.6 L568.1,889.0 M-15.7,596.9 L23.1,619.3 M451.3,866.6 L490.2,889.0 M62.0,731.7 L101.0,754.2 M217.7,821.6 L256.7,844.1"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.4" data-role="decor" d="M256.7,349.6 L217.7,372.1 M139.9,417.1 L101.0,439.5 M101.0,439.5 L62.0,462.0 M62.0,507.0 L23.1,529.4 M490.2,304.7 L451.3,327.2 M568.1,304.7 L529.2,327.2 M840.6,372.1 L801.6,394.6 M879.5,394.6 L840.6,417.1 M334.5,844.1 L295.6,866.6 M996.3,551.9 L957.3,574.4 M996.3,596.9 L957.3,619.3 M996.3,641.8 L957.3,664.3 M762.7,821.6 L723.8,844.1 M918.4,462.0 L957.3,484.5 M957.3,529.4 L996.3,551.9 M490.2,304.7 L529.2,327.2 M957.3,574.4 L996.3,596.9 M957.3,619.3 L996.3,641.8 M295.6,327.2 L334.5,349.6 M645.9,844.1 L684.9,866.6 M23.1,664.3 L62.0,686.8 M101.0,754.2 L139.9,776.7 M139.9,776.7 L178.8,799.1 M178.8,799.1 L217.7,821.6"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.4" data-role="decor" d="M217.7,372.1 L178.8,394.6 M178.8,394.6 L139.9,417.1 M373.4,327.2 L334.5,349.6 M62.0,641.8 L23.1,664.3 M684.9,327.2 L645.9,349.6 M101.0,709.2 L62.0,731.7 M295.6,821.6 L256.7,844.1 M957.3,484.5 L918.4,507.0 M645.9,844.1 L607.0,866.6 M918.4,731.7 L879.5,754.2 M879.5,754.2 L840.6,776.7 M801.6,799.1 L762.7,821.6 M723.8,349.6 L762.7,372.1 M879.5,439.5 L918.4,462.0 M918.4,686.8 L957.3,709.2 M62.0,462.0 L101.0,484.5 M23.1,529.4 L62.0,551.9 M334.5,844.1 L373.4,866.6"/>



<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.4" data-role="decor" d="M62.0,462.0 L23.1,484.5 M23.1,529.4 L-15.7,551.9 M23.1,619.3 L-15.7,641.8 M645.9,304.7 L607.0,327.2 M762.7,327.2 L723.8,349.6 M957.3,439.5 L918.4,462.0 M996.3,686.8 L957.3,709.2 M645.9,304.7 L684.9,327.2 M957.3,484.5 L996.3,507.0 M334.5,304.7 L373.4,327.2 M918.4,731.7 L957.3,754.2 M178.8,349.6 L217.7,372.1 M139.9,372.1 L178.8,394.6 M101.0,394.6 L139.9,417.1 M62.0,417.1 L101.0,439.5 M762.7,821.6 L801.6,844.1 M607.0,866.6 L645.9,889.0 M-15.7,551.9 L23.1,574.4 M-15.7,641.8 L23.1,664.3 M373.4,866.6 L412.4,889.0 M23.1,709.2 L62.0,731.7 M256.7,844.1 L295.6,866.6"/>











<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.4" data-role="decor" d="M334.5,349.6 L295.6,372.1 M101.0,484.5 L62.0,507.0 M451.3,327.2 L412.4,349.6 M529.2,327.2 L490.2,349.6 M607.0,327.2 L568.1,349.6 M178.8,754.2 L139.9,776.7 M217.7,776.7 L178.8,799.1 M918.4,462.0 L879.5,484.5 M957.3,529.4 L918.4,551.9 M490.2,844.1 L451.3,866.6 M957.3,619.3 L918.4,641.8 M684.9,821.6 L645.9,844.1 M529.2,327.2 L568.1,349.6 M451.3,327.2 L490.2,349.6 M918.4,641.8 L957.3,664.3 M217.7,372.1 L256.7,394.6 M178.8,394.6 L217.7,417.1 M139.9,417.1 L178.8,439.5 M723.8,799.1 L762.7,821.6 M490.2,844.1 L529.2,866.6 M295.6,821.6 L334.5,844.1"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.4" data-role="decor" d="M295.6,372.1 L256.7,394.6 M256.7,394.6 L217.7,417.1 M178.8,439.5 L139.9,462.0 M101.0,529.4 L62.0,551.9 M101.0,619.3 L62.0,641.8 M645.9,349.6 L607.0,372.1 M918.4,507.0 L879.5,529.4 M607.0,821.6 L568.1,844.1 M879.5,709.2 L840.6,731.7 M723.8,799.1 L684.9,821.6 M879.5,664.3 L918.4,686.8 M62.0,551.9 L101.0,574.4 M62.0,641.8 L101.0,664.3 M373.4,821.6 L412.4,844.1 M139.9,731.7 L178.8,754.2 M178.8,754.2 L217.7,776.7 M217.7,776.7 L256.7,799.1"/>

<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.5" data-role="decor" d="M217.7,417.1 L178.8,439.5 M412.4,349.6 L373.4,372.1 M101.0,574.4 L62.0,596.9 M139.9,686.8 L101.0,709.2 M334.5,799.1 L295.6,821.6 M451.3,821.6 L412.4,844.1 M529.2,821.6 L490.2,844.1 M918.4,641.8 L879.5,664.3 M840.6,731.7 L801.6,754.2 M762.7,776.7 L723.8,799.1 M684.9,372.1 L723.8,394.6 M840.6,462.0 L879.5,484.5 M568.1,349.6 L607.0,372.1 M879.5,529.4 L918.4,551.9 M412.4,349.6 L451.3,372.1 M295.6,372.1 L334.5,394.6 M101.0,484.5 L139.9,507.0 M529.2,821.6 L568.1,844.1 M62.0,596.9 L101.0,619.3 M451.3,821.6 L490.2,844.1"/>

<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.4" data-role="decor" d="M139.9,462.0 L101.0,484.5 M101.0,664.3 L62.0,686.8 M762.7,372.1 L723.8,394.6 M801.6,394.6 L762.7,417.1 M840.6,417.1 L801.6,439.5 M879.5,439.5 L840.6,462.0 M373.4,821.6 L334.5,844.1 M957.3,574.4 L918.4,596.9 M918.4,686.8 L879.5,709.2 M645.9,349.6 L684.9,372.1 M879.5,484.5 L918.4,507.0 M918.4,551.9 L957.3,574.4 M918.4,596.9 L957.3,619.3 M334.5,349.6 L373.4,372.1 M840.6,731.7 L879.5,754.2 M801.6,754.2 L840.6,776.7 M762.7,776.7 L801.6,799.1 M62.0,507.0 L101.0,529.4 M607.0,821.6 L645.9,844.1 M101.0,709.2 L139.9,731.7 M256.7,799.1 L295.6,821.6"/>












<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.5" data-role="decor" d="M373.4,372.1 L334.5,394.6 M139.9,641.8 L101.0,664.3 M217.7,731.7 L178.8,754.2 M256.7,754.2 L217.7,776.7 M412.4,799.1 L373.4,821.6 M645.9,799.1 L607.0,821.6 M607.0,372.1 L645.9,394.6 M256.7,394.6 L295.6,417.1 M801.6,709.2 L840.6,731.7 M217.7,417.1 L256.7,439.5 M178.8,439.5 L217.7,462.0 M684.9,776.7 L723.8,799.1 M101.0,529.4 L139.9,551.9"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.5" data-role="decor" d="M334.5,394.6 L295.6,417.1 M178.8,484.5 L139.9,507.0 M139.9,551.9 L101.0,574.4 M139.9,596.9 L101.0,619.3 M607.0,372.1 L568.1,394.6 M723.8,394.6 L684.9,417.1 M762.7,417.1 L723.8,439.5 M801.6,439.5 L762.7,462.0 M840.6,462.0 L801.6,484.5 M568.1,799.1 L529.2,821.6 M879.5,664.3 L840.6,686.8 M840.6,507.0 L879.5,529.4 M373.4,372.1 L412.4,394.6 M762.7,731.7 L801.6,754.2 M723.8,754.2 L762.7,776.7 M568.1,799.1 L607.0,821.6 M101.0,574.4 L139.9,596.9 M101.0,619.3 L139.9,641.8 M412.4,799.1 L451.3,821.6 M139.9,686.8 L178.8,709.2 M295.6,776.7 L334.5,799.1"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.5" data-role="decor" d="M295.6,417.1 L256.7,439.5 M217.7,462.0 L178.8,484.5 M451.3,372.1 L412.4,394.6 M529.2,372.1 L490.2,394.6 M178.8,664.3 L139.9,686.8 M373.4,776.7 L334.5,799.1 M879.5,529.4 L840.6,551.9 M490.2,799.1 L451.3,821.6 M879.5,619.3 L840.6,641.8 M840.6,686.8 L801.6,709.2 M684.9,776.7 L645.9,799.1 M645.9,394.6 L684.9,417.1 M529.2,372.1 L568.1,394.6 M451.3,372.1 L490.2,394.6 M840.6,641.8 L879.5,664.3 M139.9,507.0 L178.8,529.4 M490.2,799.1 L529.2,821.6 M178.8,709.2 L217.7,731.7 M217.7,731.7 L256.7,754.2 M256.7,754.2 L295.6,776.7"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.5" data-role="decor" d="M256.7,439.5 L217.7,462.0 M879.5,574.4 L840.6,596.9 M801.6,709.2 L762.7,731.7 M723.8,754.2 L684.9,776.7 M684.9,417.1 L723.8,439.5 M801.6,484.5 L840.6,507.0 M840.6,551.9 L879.5,574.4 M840.6,596.9 L879.5,619.3 M334.5,394.6 L373.4,417.1 M607.0,776.7 L645.9,799.1 M139.9,641.8 L178.8,664.3"/>


<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.5" data-role="decor" d="M139.9,507.0 L101.0,529.4 M490.2,349.6 L451.3,372.1 M568.1,349.6 L529.2,372.1 M684.9,372.1 L645.9,394.6 M178.8,709.2 L139.9,731.7 M295.6,776.7 L256.7,799.1 M879.5,484.5 L840.6,507.0 M918.4,551.9 L879.5,574.4 M918.4,596.9 L879.5,619.3 M801.6,754.2 L762.7,776.7 M723.8,394.6 L762.7,417.1 M762.7,417.1 L801.6,439.5 M801.6,439.5 L840.6,462.0 M490.2,349.6 L529.2,372.1 M879.5,574.4 L918.4,596.9 M879.5,619.3 L918.4,641.8 M840.6,686.8 L879.5,709.2 M139.9,462.0 L178.8,484.5 M645.9,799.1 L684.9,821.6 M101.0,664.3 L139.9,686.8 M334.5,799.1 L373.4,821.6"/>

<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.4" data-role="decor" d="M62.0,551.9 L23.1,574.4 M62.0,596.9 L23.1,619.3 M723.8,349.6 L684.9,372.1 M139.9,731.7 L101.0,754.2 M256.7,799.1 L217.7,821.6 M412.4,844.1 L373.4,866.6 M568.1,844.1 L529.2,866.6 M957.3,664.3 L918.4,686.8 M840.6,776.7 L801.6,799.1 M762.7,372.1 L801.6,394.6 M801.6,394.6 L840.6,417.1 M840.6,417.1 L879.5,439.5 M607.0,327.2 L645.9,349.6 M918.4,507.0 L957.3,529.4 M373.4,327.2 L412.4,349.6 M256.7,349.6 L295.6,372.1 M879.5,709.2 L918.4,731.7 M101.0,439.5 L139.9,462.0 M684.9,821.6 L723.8,844.1 M568.1,844.1 L607.0,866.6 M23.1,574.4 L62.0,596.9 M23.1,619.3 L62.0,641.8 M412.4,844.1 L451.3,866.6 M62.0,686.8 L101.0,709.2"/>









<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.5" data-role="decor" d="M412.4,394.6 L373.4,417.1 M178.8,529.4 L139.9,551.9 M178.8,619.3 L139.9,641.8 M645.9,394.6 L607.0,417.1 M217.7,686.8 L178.8,709.2 M334.5,754.2 L295.6,776.7 M840.6,507.0 L801.6,529.4 M607.0,776.7 L568.1,799.1 M762.7,731.7 L723.8,754.2 M723.8,439.5 L762.7,462.0 M762.7,462.0 L801.6,484.5 M801.6,664.3 L840.6,686.8 M295.6,417.1 L334.5,439.5 M178.8,484.5 L217.7,507.0 M139.9,551.9 L178.8,574.4 M373.4,776.7 L412.4,799.1"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.5" data-role="decor" d="M373.4,417.1 L334.5,439.5 M217.7,507.0 L178.8,529.4 M490.2,394.6 L451.3,417.1 M568.1,394.6 L529.2,417.1 M723.8,439.5 L684.9,462.0 M762.7,462.0 L723.8,484.5 M801.6,484.5 L762.7,507.0 M840.6,551.9 L801.6,574.4 M840.6,596.9 L801.6,619.3 M490.2,394.6 L529.2,417.1 M801.6,574.4 L840.6,596.9 M801.6,619.3 L840.6,641.8 M723.8,709.2 L762.7,731.7 M684.9,731.7 L723.8,754.2 M334.5,754.2 L373.4,776.7"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.5" data-role="decor" d="M334.5,439.5 L295.6,462.0 M256.7,484.5 L217.7,507.0 M217.7,641.8 L178.8,664.3 M412.4,754.2 L373.4,776.7 M801.6,664.3 L762.7,686.8 M645.9,754.2 L607.0,776.7 M607.0,417.1 L645.9,439.5 M762.7,507.0 L801.6,529.4 M178.8,529.4 L217.7,551.9 M217.7,686.8 L256.7,709.2 M256.7,709.2 L295.6,731.7 M295.6,731.7 L334.5,754.2"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.6" data-role="decor" d="M295.6,462.0 L256.7,484.5 M217.7,551.9 L178.8,574.4 M217.7,596.9 L178.8,619.3 M607.0,417.1 L568.1,439.5 M762.7,686.8 L723.8,709.2 M684.9,731.7 L645.9,754.2 M373.4,417.1 L412.4,439.5 M568.1,754.2 L607.0,776.7 M178.8,574.4 L217.7,596.9 M178.8,619.3 L217.7,641.8 M412.4,754.2 L451.3,776.7"/>














<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.6" data-role="decor" d="M451.3,417.1 L412.4,439.5 M256.7,664.3 L217.7,686.8 M373.4,731.7 L334.5,754.2 M801.6,529.4 L762.7,551.9 M490.2,754.2 L451.3,776.7 M568.1,754.2 L529.2,776.7 M723.8,709.2 L684.9,731.7 M645.9,439.5 L684.9,462.0 M684.9,462.0 L723.8,484.5 M723.8,484.5 L762.7,507.0 M529.2,417.1 L568.1,439.5 M451.3,417.1 L490.2,439.5 M762.7,641.8 L801.6,664.3 M334.5,439.5 L373.4,462.0 M217.7,507.0 L256.7,529.4 M490.2,754.2 L529.2,776.7"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.6" data-role="decor" d="M412.4,439.5 L373.4,462.0 M256.7,619.3 L217.7,641.8 M684.9,462.0 L645.9,484.5 M762.7,507.0 L723.8,529.4 M607.0,731.7 L568.1,754.2 M684.9,686.8 L723.8,709.2 M645.9,709.2 L684.9,731.7 M217.7,551.9 L256.7,574.4 M373.4,731.7 L412.4,754.2"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.6" data-role="decor" d="M373.4,462.0 L334.5,484.5 M334.5,484.5 L295.6,507.0 M490.2,439.5 L451.3,462.0 M568.1,439.5 L529.2,462.0 M762.7,551.9 L723.8,574.4 M529.2,731.7 L490.2,754.2 M723.8,664.3 L684.9,686.8 M645.9,709.2 L607.0,731.7 M490.2,439.5 L529.2,462.0 M723.8,619.3 L762.7,641.8 M295.6,686.8 L334.5,709.2"/>

<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.6" data-role="decor" d="M295.6,507.0 L256.7,529.4 M256.7,574.4 L217.7,596.9 M723.8,484.5 L684.9,507.0 M451.3,731.7 L412.4,754.2 M762.7,641.8 L723.8,664.3 M568.1,439.5 L607.0,462.0 M723.8,529.4 L762.7,551.9 M412.4,439.5 L451.3,462.0 M529.2,731.7 L568.1,754.2 M217.7,596.9 L256.7,619.3 M451.3,731.7 L490.2,754.2 M256.7,664.3 L295.6,686.8 M334.5,709.2 L373.4,731.7"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.6" data-role="decor" d="M256.7,529.4 L217.7,551.9 M529.2,417.1 L490.2,439.5 M645.9,439.5 L607.0,462.0 M295.6,686.8 L256.7,709.2 M334.5,709.2 L295.6,731.7 M801.6,574.4 L762.7,596.9 M801.6,619.3 L762.7,641.8 M762.7,551.9 L801.6,574.4 M762.7,596.9 L801.6,619.3 M723.8,664.3 L762.7,686.8 M295.6,462.0 L334.5,484.5 M256.7,484.5 L295.6,507.0 M607.0,731.7 L645.9,754.2 M217.7,641.8 L256.7,664.3"/>

<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.5" data-role="decor" d="M178.8,574.4 L139.9,596.9 M684.9,417.1 L645.9,439.5 M256.7,709.2 L217.7,731.7 M295.6,731.7 L256.7,754.2 M451.3,776.7 L412.4,799.1 M529.2,776.7 L490.2,799.1 M840.6,641.8 L801.6,664.3 M568.1,394.6 L607.0,417.1 M801.6,529.4 L840.6,551.9 M412.4,394.6 L451.3,417.1 M762.7,686.8 L801.6,709.2 M256.7,439.5 L295.6,462.0 M217.7,462.0 L256.7,484.5 M645.9,754.2 L684.9,776.7 M529.2,776.7 L568.1,799.1 M139.9,596.9 L178.8,619.3 M451.3,776.7 L490.2,799.1 M178.8,664.3 L217.7,686.8"/>











<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.6" data-role="decor" d="M451.3,462.0 L412.4,484.5 M295.6,596.9 L256.7,619.3 M723.8,529.4 L684.9,551.9 M490.2,709.2 L451.3,731.7 M568.1,709.2 L529.2,731.7 M529.2,462.0 L568.1,484.5 M334.5,484.5 L373.4,507.0 M645.9,664.3 L684.9,686.8 M607.0,686.8 L645.9,709.2 M256.7,574.4 L295.6,596.9 M490.2,709.2 L529.2,731.7"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.7" data-role="decor" d="M412.4,484.5 L373.4,507.0 M373.4,507.0 L334.5,529.4 M723.8,574.4 L684.9,596.9 M607.0,686.8 L568.1,709.2 M334.5,664.3 L373.4,686.8"/>

<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.6" data-role="decor" d="M334.5,529.4 L295.6,551.9 M529.2,462.0 L490.2,484.5 M645.9,484.5 L607.0,507.0 M684.9,507.0 L645.9,529.4 M723.8,619.3 L684.9,641.8 M684.9,551.9 L723.8,574.4 M451.3,462.0 L490.2,484.5 M684.9,596.9 L723.8,619.3 M295.6,641.8 L334.5,664.3 M373.4,686.8 L412.4,709.2"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.6" data-role="decor" d="M295.6,551.9 L256.7,574.4 M607.0,462.0 L568.1,484.5 M334.5,664.3 L295.6,686.8 M373.4,686.8 L334.5,709.2 M684.9,641.8 L723.8,664.3 M295.6,507.0 L334.5,529.4 M568.1,709.2 L607.0,731.7 M256.7,619.3 L295.6,641.8 M412.4,709.2 L451.3,731.7"/>













<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.7" data-role="decor" d="M490.2,484.5 L451.3,507.0 M684.9,551.9 L645.9,574.4 M684.9,596.9 L645.9,619.3 M490.2,484.5 L529.2,507.0 M645.9,574.4 L684.9,596.9 M373.4,507.0 L412.4,529.4 M334.5,529.4 L373.4,551.9 M568.1,664.3 L607.0,686.8"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.7" data-role="decor" d="M451.3,507.0 L412.4,529.4 M373.4,596.9 L334.5,619.3 M568.1,664.3 L529.2,686.8 M334.5,574.4 L373.4,596.9 M373.4,641.8 L412.4,664.3"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.7" data-role="decor" d="M412.4,529.4 L373.4,551.9 M490.2,664.3 L451.3,686.8 M645.9,619.3 L607.0,641.8 M529.2,507.0 L568.1,529.4 M607.0,551.9 L645.9,574.4 M451.3,507.0 L490.2,529.4 M490.2,664.3 L529.2,686.8"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.7" data-role="decor" d="M373.4,551.9 L334.5,574.4 M607.0,507.0 L568.1,529.4 M645.9,529.4 L607.0,551.9 M607.0,641.8 L645.9,664.3 M334.5,619.3 L373.4,641.8 M412.4,664.3 L451.3,686.8"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.7" data-role="decor" d="M334.5,574.4 L295.6,596.9 M334.5,619.3 L295.6,641.8 M451.3,686.8 L412.4,709.2 M684.9,641.8 L645.9,664.3 M645.9,664.3 L607.0,686.8 M568.1,484.5 L607.0,507.0 M645.9,529.4 L684.9,551.9 M412.4,484.5 L451.3,507.0 M295.6,551.9 L334.5,574.4 M529.2,686.8 L568.1,709.2 M295.6,596.9 L334.5,619.3"/>












<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.7" data-role="decor" d="M568.1,484.5 L529.2,507.0 M373.4,641.8 L334.5,664.3 M412.4,664.3 L373.4,686.8 M529.2,686.8 L490.2,709.2 M607.0,507.0 L645.9,529.4 M645.9,619.3 L684.9,641.8 M451.3,686.8 L490.2,709.2"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.7" data-role="decor" d="M529.2,507.0 L490.2,529.4 M645.9,574.4 L607.0,596.9 M607.0,641.8 L568.1,664.3 M568.1,529.4 L607.0,551.9 M607.0,596.9 L645.9,619.3"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.8" data-role="decor" d="M490.2,529.4 L451.3,551.9 M607.0,551.9 L568.1,574.4 M529.2,641.8 L490.2,664.3 M490.2,529.4 L529.2,551.9"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.8" data-role="decor" d="M451.3,551.9 L412.4,574.4 M607.0,596.9 L568.1,619.3 M568.1,574.4 L607.0,596.9 M412.4,619.3 L451.3,641.8"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.7" data-role="decor" d="M412.4,574.4 L373.4,596.9 M568.1,529.4 L529.2,551.9 M568.1,619.3 L607.0,641.8 M529.2,641.8 L568.1,664.3 M373.4,596.9 L412.4,619.3 M451.3,641.8 L490.2,664.3"/>


<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.6" data-role="decor" d="M295.6,641.8 L256.7,664.3 M412.4,709.2 L373.4,731.7 M762.7,596.9 L723.8,619.3 M684.9,686.8 L645.9,709.2 M607.0,462.0 L645.9,484.5 M645.9,484.5 L684.9,507.0 M684.9,507.0 L723.8,529.4 M723.8,574.4 L762.7,596.9 M373.4,462.0 L412.4,484.5 M256.7,529.4 L295.6,551.9"/>












<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.8" data-role="decor" d="M529.2,551.9 L490.2,574.4 M451.3,551.9 L490.2,574.4 M490.2,619.3 L529.2,641.8"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.8" data-role="decor" d="M490.2,574.4 L451.3,596.9 M529.2,596.9 L490.2,619.3"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.8" data-role="decor" d="M451.3,596.9 L412.4,619.3 M490.2,619.3 L451.3,641.8 M529.2,551.9 L568.1,574.4 M412.4,574.4 L451.3,596.9"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.7" data-role="decor" d="M412.4,619.3 L373.4,641.8 M451.3,641.8 L412.4,664.3 M412.4,529.4 L451.3,551.9 M373.4,551.9 L412.4,574.4"/>














<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.8" data-role="decor" d="M568.1,574.4 L529.2,596.9 M529.2,596.9 L568.1,619.3"/>


















<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.8" data-role="decor" d="M568.1,619.3 L529.2,641.8"/>




























































































































































































<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.1" data-role="decor" d="M1346.6,664.3 L1307.7,686.8 M373.4,102.4 L412.4,124.9 M1307.7,641.8 L1346.6,664.3"/>






























































































































































































































































<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.8" data-role="decor" d="M490.2,574.4 L529.2,596.9"/>
























<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.8" data-role="decor" d="M451.3,596.9 L490.2,619.3"/>




















































































































































































































<path class="f-surface-2 s-surface-2" d="M658.9,787.9 L649.4,792.1 L649.4,810.8 L658.9,806.6 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M649.4,792.1 L638.3,794.8 L638.3,813.5 L649.4,810.8 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M638.3,794.8 L626.5,795.7 L626.5,814.4 L638.3,813.5 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M626.5,795.7 L614.6,794.8 L614.6,813.5 L626.5,814.4 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-1 s-surface-1" d="M614.6,794.8 L603.5,792.1 L603.5,810.8 L614.6,813.5 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-1 s-surface-1" d="M603.5,792.1 L594.0,787.9 L594.0,806.6 L603.5,810.8 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-1 s-surface-1" d="M594.0,787.9 L133.4,522.0 L133.4,540.7 L594.0,806.6 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-1 s-surface-1" d="M133.4,522.0 L126.1,516.5 L126.1,535.2 L133.4,540.7 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-1 s-surface-1" d="M126.1,516.5 L121.5,510.1 L121.5,528.8 L126.1,535.2 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-1 s-surface-1" d="M121.5,510.1 L120.0,503.2 L120.0,522.0 L121.5,528.8 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M880.0,649.3 L878.4,656.2 L878.4,674.9 L880.0,668.0 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M878.4,656.2 L873.8,662.6 L873.8,681.3 L878.4,674.9 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M873.8,662.6 L866.5,668.0 L866.5,686.8 L873.8,681.3 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M866.5,668.0 L658.9,787.9 L658.9,806.6 L866.5,686.8 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M658.9,806.6 L649.4,810.8" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M649.4,810.8 L638.3,813.5" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M638.3,813.5 L626.5,814.4" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M626.5,814.4 L614.6,813.5" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M614.6,813.5 L603.5,810.8" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M603.5,810.8 L594.0,806.6" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M594.0,806.6 L133.4,540.7" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M133.4,540.7 L126.1,535.2" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M126.1,535.2 L121.5,528.8" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M121.5,528.8 L120.0,522.0" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M880.0,668.0 L878.4,674.9" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M878.4,674.9 L873.8,681.3" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M873.8,681.3 L866.5,686.8" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M866.5,686.8 L658.9,806.6" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M120.0,522.0 L120.0,503.2" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M880.0,668.0 L880.0,649.3" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-0 s-ink" d="M658.9,787.9 L649.4,792.1 L638.3,794.8 L626.5,795.7 L614.6,794.8 L603.5,792.1 L594.0,787.9 L133.4,522.0 L126.1,516.5 L121.5,510.1 L120.0,503.2 L121.5,496.4 L126.1,490.0 L133.4,484.5 L341.0,364.6 L350.5,360.4 L361.6,357.8 L373.4,356.9 L385.3,357.8 L396.4,360.4 L405.9,364.6 L866.5,630.6 L873.8,636.1 L878.4,642.5 L880.0,649.3 L878.4,656.2 L873.8,662.6 L866.5,668.0 Z" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-0 s-ink" d="M717.3,360.9 L716.8,357.1 L715.4,353.2 L713.3,349.5 L710.6,346.3 L707.6,344.0 L435.1,186.7 L432.1,185.5 L429.4,185.6 L427.2,186.8 L425.8,189.1 L425.3,192.3 L425.3,274.7 L425.8,278.5 L427.2,282.4 L429.4,286.1 L432.1,289.3 L435.1,291.6 L707.6,448.9 L710.6,450.1 L713.3,450.1 L715.4,448.8 L716.8,446.5 L717.3,443.3 Z" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-ink s-ink" d="M441.2,205.2 L440.7,202.9 L439.2,200.9 L437.4,199.8 L436.0,200.2 L435.4,201.9 L436.0,204.2 L437.4,206.2 L439.2,207.3 L440.7,206.9 Z" stroke-width="0.7" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M452.3,211.6 L451.7,209.3 L450.3,207.2 L448.4,206.2 L447.0,206.6 L446.4,208.2 L447.0,210.5 L448.4,212.6 L450.3,213.7 L451.7,213.3 Z" fill="none" stroke-width="0.7" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M463.3,218.0 L462.7,215.7 L461.3,213.6 L459.5,212.6 L458.0,213.0 L457.5,214.6 L458.0,216.9 L459.5,219.0 L461.3,220.0 L462.7,219.6 Z" fill="none" stroke-width="0.7" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-ink" d="M548.6,286.0 L548.2,283.8 L547.0,281.8 L545.4,280.4 L454.5,227.9 L452.9,227.5 L451.7,228.2 L451.3,229.8 L451.3,229.8 L451.7,231.9 L452.9,234.0 L454.5,235.4 L545.4,287.8 L547.0,288.3 L548.2,287.6 L548.6,286.0 Z" stroke="none" stroke-width="0.5" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2" d="M509.7,298.7 L509.0,295.3 L507.1,292.0 L504.5,289.7 L456.5,262.0 L453.9,261.3 L452.0,262.4 L451.3,265.0 L451.3,265.0 L452.0,268.4 L453.9,271.7 L456.5,274.0 L504.5,301.7 L507.1,302.4 L509.0,301.3 L509.7,298.7 Z" stroke="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-3" d="M509.7,298.7 L509.0,295.3 L507.1,292.0 L504.5,289.7 L456.5,262.0 L453.9,261.3 L452.0,262.4 L451.3,265.0 L451.3,265.0 L452.0,268.4 L453.9,271.7 L456.5,274.0 L504.5,301.7 L507.1,302.4 L509.0,301.3 L509.7,298.7 Z" stroke="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2" d="M577.8,338.0 L577.1,334.6 L575.2,331.3 L572.6,329.0 L524.6,301.3 L522.0,300.6 L520.1,301.7 L519.4,304.3 L519.4,304.3 L520.1,307.7 L522.0,311.0 L524.6,313.3 L572.6,341.0 L575.2,341.7 L577.1,340.6 L577.8,338.0 Z" stroke="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-3" d="M577.8,338.0 L577.1,334.6 L575.2,331.3 L572.6,329.0 L524.6,301.3 L522.0,300.6 L520.1,301.7 L519.4,304.3 L519.4,304.3 L520.1,307.7 L522.0,311.0 L524.6,313.3 L572.6,341.0 L575.2,341.7 L577.1,340.6 L577.8,338.0 Z" stroke="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2" d="M645.9,377.4 L645.2,374.0 L643.3,370.7 L640.7,368.4 L592.7,340.7 L590.1,340.0 L588.2,341.1 L587.5,343.7 L587.5,343.7 L588.2,347.1 L590.1,350.3 L592.7,352.6 L640.7,380.4 L643.3,381.1 L645.2,380.0 L645.9,377.4 Z" stroke="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-3" d="M645.9,377.4 L645.2,374.0 L643.3,370.7 L640.7,368.4 L592.7,340.7 L590.1,340.0 L588.2,341.1 L587.5,343.7 L587.5,343.7 L588.2,347.1 L590.1,350.3 L592.7,352.6 L640.7,380.4 L643.3,381.1 L645.2,380.0 L645.9,377.4 Z" stroke="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2" d="M714.1,416.7 L713.4,413.3 L711.5,410.0 L708.9,407.7 L660.9,380.0 L658.3,379.3 L656.4,380.4 L655.7,383.0 L655.7,383.0 L656.4,386.4 L658.3,389.7 L660.9,392.0 L708.9,419.7 L711.5,420.4 L713.4,419.3 L714.1,416.7 Z" stroke="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-accent" d="M684.9,399.8 L684.2,396.4 L682.3,393.2 L679.7,390.9 L660.9,380.0 L658.3,379.3 L656.4,380.4 L655.7,383.0 L655.7,383.0 L656.4,386.4 L658.3,389.7 L660.9,392.0 L679.7,402.8 L682.3,403.5 L684.2,402.4 L684.9,399.8 Z" stroke="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-mute" d="M457.8,312.2 L457.8,438.8" fill="none" stroke-width="0.7" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2 2.5"/>
<path class="s-mute" d="M671.9,435.8 L671.9,562.4" fill="none" stroke-width="0.7" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2 2.5"/>
<path class="s-mute" d="M230.7,442.5 L730.3,731.0" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="3 3"/>
<path class="s-ink" d="M354.0,513.7 L361.8,518.2" fill="none" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-ink s-ink" d="M373.4,524.9 L355.3,521.9 L368.2,514.5 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M477.2,584.9 L485.0,589.4" fill="none" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-ink s-ink" d="M496.7,596.1 L478.6,593.1 L491.5,585.7 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M600.5,656.1 L608.3,660.5" fill="none" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-ink s-ink" d="M620.0,667.3 L601.9,664.3 L614.7,656.8 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M399.4,405.8 L295.6,465.8 L295.6,540.7 L399.4,480.7 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-1 s-surface-1" d="M295.6,465.8 L204.8,413.3 L204.8,488.2 L295.6,540.7 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M399.4,480.7 L295.6,540.7" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M295.6,540.7 L204.8,488.2" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M399.4,480.7 L399.4,405.8" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M295.6,540.7 L295.6,465.8" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M204.8,488.2 L204.8,413.3" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-0 s-ink" d="M308.6,353.4 L399.4,405.8 L295.6,465.8 L204.8,413.3 Z" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-0 s-ink" d="M248.6,472.3 L247.8,466.1 L245.5,459.5 L241.9,453.3 L237.3,448.0 L232.3,444.2 L227.3,442.3 L222.8,442.3 L219.2,444.4 L216.9,448.3 L216.1,453.6 L216.9,459.8 L219.2,466.4 L222.8,472.6 L227.3,477.9 L232.3,481.7 L237.3,483.7 L241.9,483.6 L245.5,481.5 L247.8,477.7 Z" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M225.1,458.8 L230.8,468.7 L240.6,460.6" fill="none" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-ink" d="M285.9,484.9 L285.5,483.0 L284.4,481.1 L282.9,479.8 L259.6,466.3 L258.1,465.9 L257.1,466.6 L256.7,468.0 L256.7,468.0 L257.1,469.9 L258.1,471.8 L259.6,473.1 L282.9,486.6 L284.4,486.9 L285.5,486.3 L285.9,484.9 Z" stroke="none" stroke-width="0.5" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-3" d="M276.1,496.7 L275.8,495.1 L274.9,493.5 L273.7,492.5 L259.1,484.0 L257.9,483.7 L257.0,484.2 L256.7,485.4 L256.7,485.4 L257.0,487.0 L257.9,488.6 L259.1,489.6 L273.7,498.1 L274.9,498.4 L275.8,497.9 L276.1,496.7 Z" stroke="none" stroke-width="0.5" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-3" d="M360.8,409.4 L358.9,410.0 L356.8,410.0 L355.0,409.4 L302.4,379.1 L301.3,378.0 L301.3,376.7 L302.4,375.7 L302.4,375.7 L304.3,375.1 L306.4,375.1 L308.2,375.7 L360.8,406.0 L361.9,407.1 L361.9,408.3 L360.8,409.4 Z" stroke="none" stroke-width="0.5" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2" d="M325.1,407.5 L323.3,408.1 L321.1,408.1 L319.3,407.5 L286.2,388.4 L285.1,387.3 L285.1,386.1 L286.2,385.0 L286.2,385.0 L288.0,384.4 L290.2,384.4 L292.0,385.0 L325.1,404.1 L326.2,405.2 L326.2,406.5 L325.1,407.5 Z" stroke="none" stroke-width="0.5" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-0 s-ink" d="M375.4,457.2 L376.0,454.2 L377.7,451.3 L379.9,449.3 L382.2,448.7 L383.9,449.6 L384.5,451.9 L383.9,454.9 L382.2,457.8 L379.9,459.8 L377.7,460.4 L376.0,459.4 Z" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M522.7,477.0 L418.9,536.9 L418.9,611.9 L522.7,551.9 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-1 s-surface-1" d="M418.9,536.9 L328.0,484.5 L328.0,559.4 L418.9,611.9 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M522.7,551.9 L418.9,611.9" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M418.9,611.9 L328.0,559.4" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M522.7,551.9 L522.7,477.0" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M418.9,611.9 L418.9,536.9" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M328.0,559.4 L328.0,484.5" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-0 s-ink" d="M431.8,424.6 L522.7,477.0 L418.9,536.9 L328.0,484.5 Z" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-0 s-ink" d="M371.8,543.5 L371.0,537.2 L368.7,530.7 L365.1,524.5 L360.6,519.2 L355.6,515.4 L350.6,513.4 L346.1,513.5 L342.5,515.5 L340.2,519.4 L339.4,524.8 L340.2,531.0 L342.5,537.6 L346.1,543.8 L350.6,549.0 L355.6,552.9 L360.6,554.8 L365.1,554.8 L368.7,552.7 L371.0,548.8 Z" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M348.3,529.9 L354.0,539.8 L363.9,531.7" fill="none" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-ink" d="M409.1,556.0 L408.7,554.1 L407.7,552.3 L406.2,551.0 L382.8,537.5 L381.4,537.1 L380.3,537.7 L379.9,539.2 L379.9,539.2 L380.3,541.1 L381.4,542.9 L382.8,544.2 L406.2,557.7 L407.7,558.1 L408.7,557.5 L409.1,556.0 Z" stroke="none" stroke-width="0.5" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-3" d="M399.4,567.8 L399.1,566.2 L398.2,564.7 L397.0,563.6 L382.4,555.2 L381.1,554.9 L380.3,555.4 L379.9,556.6 L379.9,556.6 L380.3,558.2 L381.1,559.7 L382.4,560.8 L397.0,569.2 L398.2,569.6 L399.1,569.1 L399.4,567.8 Z" stroke="none" stroke-width="0.5" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-3" d="M484.1,480.6 L482.2,481.2 L480.1,481.2 L478.2,480.6 L425.7,450.2 L424.6,449.2 L424.6,447.9 L425.7,446.9 L425.7,446.9 L427.5,446.2 L429.7,446.2 L431.5,446.9 L484.1,477.2 L485.1,478.3 L485.1,479.5 L484.1,480.6 Z" stroke="none" stroke-width="0.5" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2" d="M448.4,478.7 L446.5,479.3 L444.4,479.3 L442.5,478.7 L409.4,459.6 L408.4,458.5 L408.4,457.3 L409.4,456.2 L409.4,456.2 L411.3,455.6 L413.4,455.6 L415.3,456.2 L448.4,475.3 L449.4,476.4 L449.4,477.6 L448.4,478.7 Z" stroke="none" stroke-width="0.5" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-0 s-ink" d="M498.7,528.3 L499.3,525.3 L500.9,522.5 L503.2,520.5 L505.5,519.8 L507.1,520.8 L507.7,523.1 L507.1,526.1 L505.5,528.9 L503.2,530.9 L500.9,531.6 L499.3,530.6 Z" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M645.9,548.2 L542.1,608.1 L542.1,683.0 L645.9,623.1 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-1 s-surface-1" d="M542.1,608.1 L451.3,555.7 L451.3,630.6 L542.1,683.0 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M645.9,623.1 L542.1,683.0" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M542.1,683.0 L451.3,630.6" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M645.9,623.1 L645.9,548.2" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M542.1,683.0 L542.1,608.1" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M451.3,630.6 L451.3,555.7" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-0 s-ink" d="M555.1,495.7 L645.9,548.2 L542.1,608.1 L451.3,555.7 Z" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-0 s-ink" d="M495.1,614.7 L494.3,608.4 L492.0,601.9 L488.4,595.6 L483.9,590.4 L478.9,586.6 L473.9,584.6 L469.3,584.6 L465.7,586.7 L463.4,590.6 L462.6,595.9 L463.4,602.2 L465.7,608.7 L469.3,614.9 L473.9,620.2 L478.9,624.0 L483.9,626.0 L488.4,626.0 L492.0,623.9 L494.3,620.0 Z" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M471.6,601.1 L477.3,611.0 L487.2,602.9" fill="none" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-ink" d="M532.4,627.2 L532.0,625.3 L530.9,623.4 L529.5,622.2 L506.1,608.7 L504.7,608.3 L503.6,608.9 L503.2,610.4 L503.2,610.4 L503.6,612.3 L504.7,614.1 L506.1,615.4 L529.5,628.9 L530.9,629.3 L532.0,628.7 L532.4,627.2 Z" stroke="none" stroke-width="0.5" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-3" d="M522.7,639.0 L522.3,637.4 L521.4,635.9 L520.2,634.8 L505.6,626.4 L504.4,626.0 L503.5,626.6 L503.2,627.8 L503.2,627.8 L503.5,629.4 L504.4,630.9 L505.6,632.0 L520.2,640.4 L521.4,640.7 L522.3,640.2 L522.7,639.0 Z" stroke="none" stroke-width="0.5" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-3" d="M607.3,551.7 L605.5,552.3 L603.3,552.3 L601.5,551.7 L548.9,521.4 L547.9,520.3 L547.9,519.1 L548.9,518.0 L548.9,518.0 L550.8,517.4 L552.9,517.4 L554.8,518.0 L607.3,548.4 L608.4,549.4 L608.4,550.7 L607.3,551.7 Z" stroke="none" stroke-width="0.5" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2" d="M571.6,549.9 L569.8,550.5 L567.7,550.5 L565.8,549.9 L532.7,530.8 L531.6,529.7 L531.6,528.5 L532.7,527.4 L532.7,527.4 L534.6,526.8 L536.7,526.8 L538.6,527.4 L571.6,546.5 L572.7,547.6 L572.7,548.8 L571.6,549.9 Z" stroke="none" stroke-width="0.5" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-0 s-ink" d="M621.9,599.5 L622.5,596.5 L624.2,593.6 L626.5,591.6 L628.7,591.0 L630.4,592.0 L631.0,594.2 L630.4,597.2 L628.7,600.1 L626.5,602.1 L624.2,602.7 L622.5,601.8 Z" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M769.2,619.3 L665.4,679.3 L665.4,754.2 L769.2,694.3 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-1 s-surface-1" d="M665.4,679.3 L574.6,626.8 L574.6,701.7 L665.4,754.2 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M769.2,694.3 L665.4,754.2" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M665.4,754.2 L574.6,701.7" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M769.2,694.3 L769.2,619.3" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M665.4,754.2 L665.4,679.3" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M574.6,701.7 L574.6,626.8" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-accent-tint s-ink" d="M678.4,566.9 L769.2,619.3 L665.4,679.3 L574.6,626.8 Z" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-accent s-accent" d="M618.4,685.8 L617.6,679.6 L615.3,673.0 L611.7,666.8 L607.2,661.5 L602.1,657.7 L597.1,655.8 L592.6,655.8 L589.0,657.9 L586.7,661.8 L585.9,667.1 L586.7,673.3 L589.0,679.9 L592.6,686.1 L597.1,691.4 L602.1,695.2 L607.2,697.2 L611.7,697.1 L615.3,695.1 L617.6,691.2 Z" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-surface-0" d="M594.9,672.3 L600.6,682.2 L610.4,674.1" fill="none" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-accent" d="M655.7,698.4 L655.3,696.5 L654.2,694.6 L652.7,693.3 L629.4,679.8 L627.9,679.4 L626.9,680.1 L626.5,681.5 L626.5,681.5 L626.9,683.4 L627.9,685.3 L629.4,686.6 L652.7,700.1 L654.2,700.5 L655.3,699.8 L655.7,698.4 Z" stroke="none" stroke-width="0.5" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-3" d="M645.9,710.2 L645.6,708.6 L644.7,707.0 L643.5,706.0 L628.9,697.5 L627.7,697.2 L626.8,697.7 L626.5,698.9 L626.5,698.9 L626.8,700.5 L627.7,702.1 L628.9,703.2 L643.5,711.6 L644.7,711.9 L645.6,711.4 L645.9,710.2 Z" stroke="none" stroke-width="0.5" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-3" d="M730.6,622.9 L728.7,623.5 L726.6,623.5 L724.8,622.9 L672.2,592.6 L671.1,591.5 L671.1,590.3 L672.2,589.2 L672.2,589.2 L674.1,588.6 L676.2,588.6 L678.0,589.2 L730.6,619.5 L731.7,620.6 L731.7,621.8 L730.6,622.9 Z" stroke="none" stroke-width="0.5" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2" d="M694.9,621.0 L693.1,621.6 L690.9,621.6 L689.1,621.0 L656.0,601.9 L654.9,600.9 L654.9,599.6 L656.0,598.6 L656.0,598.6 L657.8,597.9 L660.0,597.9 L661.8,598.6 L694.9,617.7 L696.0,618.7 L696.0,620.0 L694.9,621.0 Z" stroke="none" stroke-width="0.5" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-accent s-accent" d="M745.2,670.7 L745.8,667.7 L747.5,664.8 L749.7,662.8 L752.0,662.2 L753.7,663.1 L754.3,665.4 L753.7,668.4 L752.0,671.3 L749.7,673.3 L747.5,673.9 L745.8,672.9 Z" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/></g>`

export function LiniqoCiPipelineStages(props: Omit<IllustrationProps, "art" | "svg" | "label"> & { label?: string }) {
  return <Illustration art={art} label="CI pipeline stages" {...props} />
}
