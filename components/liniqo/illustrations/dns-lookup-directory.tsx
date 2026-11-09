import { Illustration, type IllustrationProps } from "@/components/liniqo/illustration"

const art = `<g fill="none" stroke-linejoin="round" stroke-linecap="round"><path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.0" data-role="decor" d="M459.5,166.8 L419.0,190.2 M459.5,166.8 L500.0,190.2"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.1" data-role="decor" d="M419.0,190.2 L378.5,213.6 M500.0,190.2 L459.5,213.6 M500.0,190.2 L540.4,213.6 M419.0,190.2 L459.5,213.6"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.1" data-role="decor" d="M378.5,213.6 L338.0,236.9 M540.4,1101.7 L500.0,1125.1 M621.4,1101.7 L580.9,1125.1 M540.4,1101.7 L580.9,1125.1 M459.5,1101.7 L500.0,1125.1"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.1" data-role="decor" d="M338.0,236.9 L297.5,260.3 M-188.2,540.8 L-228.6,564.1 M500.0,1078.3 L459.5,1101.7 M580.9,1078.3 L540.4,1101.7 M338.0,236.9 L378.5,260.3 M580.9,1078.3 L621.4,1101.7 M500.0,1078.3 L540.4,1101.7 M419.0,1078.3 L459.5,1101.7"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.1" data-role="decor" d="M297.5,260.3 L257.1,283.7 M-147.7,517.4 L-188.2,540.8 M-188.2,587.5 L-228.6,610.9 M-188.2,634.3 L-228.6,657.6 M-188.2,681.0 L-228.6,704.4 M1228.6,610.9 L1188.2,634.3 M1228.6,657.6 L1188.2,681.0 M1228.6,704.4 L1188.2,727.8 M702.4,1055.0 L661.9,1078.3 M1188.2,587.5 L1228.6,610.9 M1188.2,634.3 L1228.6,657.6 M1188.2,681.0 L1228.6,704.4 M1188.2,727.8 L1228.6,751.1 M621.4,1055.0 L661.9,1078.3 M-228.6,610.9 L-188.2,634.3 M-228.6,657.6 L-188.2,681.0 M-228.6,704.4 L-188.2,727.8"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.2" data-role="decor" d="M257.1,283.7 L216.6,307.0 M-107.2,494.0 L-147.7,517.4 M-147.7,564.1 L-188.2,587.5 M459.5,260.3 L419.0,283.7 M621.4,260.3 L580.9,283.7 M540.4,1055.0 L500.0,1078.3 M742.9,1031.6 L702.4,1055.0 M1147.7,564.1 L1188.2,587.5 M540.4,260.3 L580.9,283.7 M378.5,260.3 L419.0,283.7 M1147.7,751.1 L1188.2,774.5 M459.5,1055.0 L500.0,1078.3"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.2" data-role="decor" d="M216.6,307.0 L176.1,330.4 M-147.7,610.9 L-188.2,634.3 M540.4,260.3 L500.0,283.7 M-147.7,704.4 L-188.2,727.8 M1188.2,587.5 L1147.7,610.9 M1188.2,727.8 L1147.7,751.1 M1147.7,797.9 L1107.2,821.2 M1147.7,610.9 L1188.2,634.3 M459.5,260.3 L500.0,283.7 M1147.7,704.4 L1188.2,727.8 M257.1,283.7 L297.5,307.0 M661.9,1031.6 L702.4,1055.0 M-188.2,587.5 L-147.7,610.9 M-188.2,727.8 L-147.7,751.1"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.2" data-role="decor" d="M176.1,330.4 L135.6,353.8 M-26.2,447.3 L-66.7,470.7 M-107.2,540.8 L-147.7,564.1 M419.0,283.7 L378.5,307.0 M661.9,283.7 L621.4,307.0 M500.0,1031.6 L459.5,1055.0 M580.9,1031.6 L540.4,1055.0 M1147.7,751.1 L1107.2,774.5 M1107.2,821.2 L1066.7,844.6 M823.8,984.9 L783.3,1008.2 M1107.2,540.8 L1147.7,564.1 M580.9,283.7 L621.4,307.0 M338.0,283.7 L378.5,307.0 M216.6,307.0 L257.1,330.4 M-107.2,494.0 L-66.7,517.4 M702.4,1008.2 L742.9,1031.6 M500.0,1031.6 L540.4,1055.0 M419.0,1031.6 L459.5,1055.0 M-147.7,751.1 L-107.2,774.5"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.2" data-role="decor" d="M135.6,353.8 L95.1,377.2 M95.1,377.2 L54.6,400.5 M54.6,400.5 L14.2,423.9 M14.2,423.9 L-26.2,447.3 M297.5,307.0 L257.1,330.4 M-107.2,587.5 L-147.7,610.9 M500.0,283.7 L459.5,307.0 M580.9,283.7 L540.4,307.0 M-107.2,727.8 L-147.7,751.1 M1147.7,564.1 L1107.2,587.5 M702.4,1008.2 L661.9,1031.6 M1066.7,844.6 L1026.2,868.0 M702.4,307.0 L742.9,330.4 M1107.2,587.5 L1147.7,610.9 M500.0,283.7 L540.4,307.0 M419.0,283.7 L459.5,307.0 M1107.2,727.8 L1147.7,751.1 M1066.7,797.9 L1107.2,821.2 M176.1,330.4 L216.6,353.8 M-147.7,564.1 L-107.2,587.5 M297.5,1008.2 L338.0,1031.6"/>




<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.2" data-role="decor" d="M-66.7,470.7 L-107.2,494.0 M338.0,283.7 L297.5,307.0 M-147.7,657.6 L-188.2,681.0 M419.0,1031.6 L378.5,1055.0 M1188.2,634.3 L1147.7,657.6 M1188.2,681.0 L1147.7,704.4 M661.9,1031.6 L621.4,1055.0 M783.3,1008.2 L742.9,1031.6 M661.9,283.7 L702.4,307.0 M1147.7,657.6 L1188.2,681.0 M1107.2,774.5 L1147.7,797.9 M-147.7,517.4 L-107.2,540.8 M580.9,1031.6 L621.4,1055.0 M-188.2,634.3 L-147.7,657.6 M-188.2,681.0 L-147.7,704.4 M338.0,1031.6 L378.5,1055.0"/>



<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.1" data-role="decor" d="M-228.6,564.1 L-269.1,587.5 M459.5,213.6 L419.0,236.9 M540.4,213.6 L500.0,236.9 M1269.1,727.8 L1228.6,751.1 M540.4,213.6 L580.9,236.9 M459.5,213.6 L500.0,236.9 M378.5,213.6 L419.0,236.9"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.1" data-role="decor" d="M-269.1,587.5 L-309.6,610.9 M-269.1,634.3 L-309.6,657.6 M1309.6,657.6 L1269.1,681.0 M1309.6,704.4 L1269.1,727.8 M1269.1,634.3 L1309.6,657.6 M1269.1,681.0 L1309.6,704.4 M-309.6,610.9 L-269.1,634.3 M-309.6,657.6 L-269.1,681.0"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.0" data-role="decor" d="M-309.6,610.9 L-350.1,634.3 M1350.1,681.0 L1309.6,704.4 M1309.6,657.6 L1350.1,681.0 M-350.1,634.3 L-309.6,657.6"/>


<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.1" data-role="decor" d="M419.0,236.9 L378.5,260.3 M500.0,236.9 L459.5,260.3 M580.9,236.9 L540.4,260.3 M1228.6,751.1 L1188.2,774.5 M580.9,236.9 L621.4,260.3 M500.0,236.9 L540.4,260.3 M419.0,236.9 L459.5,260.3 M-228.6,564.1 L-188.2,587.5"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.1" data-role="decor" d="M378.5,260.3 L338.0,283.7 M459.5,1055.0 L419.0,1078.3 M621.4,1055.0 L580.9,1078.3 M1188.2,774.5 L1147.7,797.9 M621.4,260.3 L661.9,283.7 M297.5,260.3 L338.0,283.7 M-188.2,540.8 L-147.7,564.1 M540.4,1055.0 L580.9,1078.3 M378.5,1055.0 L419.0,1078.3"/>


<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.2" data-role="decor" d="M257.1,330.4 L216.6,353.8 M378.5,307.0 L338.0,330.4 M1107.2,540.8 L1066.7,564.1 M459.5,1008.2 L419.0,1031.6 M540.4,1008.2 L500.0,1031.6 M621.4,1008.2 L580.9,1031.6 M1107.2,774.5 L1066.7,797.9 M742.9,984.9 L702.4,1008.2 M985.7,891.4 L945.3,914.7 M945.3,914.7 L904.8,938.1 M742.9,330.4 L783.3,353.8 M621.4,307.0 L661.9,330.4 M1026.2,821.2 L1066.7,844.6 M135.6,353.8 L176.1,377.2 M95.1,377.2 L135.6,400.5 M-26.2,447.3 L14.2,470.7 M783.3,961.5 L823.8,984.9 M-107.2,540.8 L-66.7,564.1 M540.4,1008.2 L580.9,1031.6 M459.5,1008.2 L500.0,1031.6 M378.5,1008.2 L419.0,1031.6 M-107.2,774.5 L-66.7,797.9 M257.1,984.9 L297.5,1008.2"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.2" data-role="decor" d="M216.6,353.8 L176.1,377.2 M-26.2,494.0 L-66.7,517.4 M-66.7,564.1 L-107.2,587.5 M459.5,307.0 L419.0,330.4 M621.4,307.0 L580.9,330.4 M-66.7,751.1 L-107.2,774.5 M742.9,330.4 L702.4,353.8 M338.0,984.9 L297.5,1008.2 M783.3,353.8 L823.8,377.2 M1026.2,494.0 L1066.7,517.4 M1066.7,564.1 L1107.2,587.5 M540.4,307.0 L580.9,330.4 M378.5,307.0 L419.0,330.4 M1066.7,751.1 L1107.2,774.5 M257.1,330.4 L297.5,353.8 M985.7,844.6 L1026.2,868.0 M54.6,400.5 L95.1,423.9 M14.2,423.9 L54.6,447.3 M661.9,984.9 L702.4,1008.2"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.2" data-role="decor" d="M176.1,377.2 L135.6,400.5 M135.6,400.5 L95.1,423.9 M95.1,423.9 L54.6,447.3 M54.6,447.3 L14.2,470.7 M338.0,330.4 L297.5,353.8 M-26.2,540.8 L-66.7,564.1 M-66.7,657.6 L-107.2,681.0 M-26.2,774.5 L-66.7,797.9 M783.3,353.8 L742.9,377.2 M419.0,984.9 L378.5,1008.2 M1107.2,634.3 L1066.7,657.6 M1107.2,681.0 L1066.7,704.4 M1026.2,821.2 L985.7,844.6 M823.8,377.2 L864.3,400.5 M864.3,400.5 L904.8,423.9 M904.8,423.9 L945.3,447.3 M945.3,447.3 L985.7,470.7 M661.9,330.4 L702.4,353.8 M1026.2,540.8 L1066.7,564.1 M1066.7,657.6 L1107.2,681.0 M1026.2,774.5 L1066.7,797.9 M216.6,353.8 L257.1,377.2 M580.9,984.9 L621.4,1008.2 M-107.2,634.3 L-66.7,657.6 M-107.2,681.0 L-66.7,704.4 M-26.2,821.2 L14.2,844.6"/>



<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.2" data-role="decor" d="M14.2,470.7 L-26.2,494.0 M-66.7,610.9 L-107.2,634.3 M540.4,307.0 L500.0,330.4 M-66.7,704.4 L-107.2,727.8 M1066.7,517.4 L1026.2,540.8 M1107.2,587.5 L1066.7,610.9 M1107.2,727.8 L1066.7,751.1 M661.9,984.9 L621.4,1008.2 M1066.7,797.9 L1026.2,821.2 M783.3,961.5 L742.9,984.9 M985.7,470.7 L1026.2,494.0 M1066.7,610.9 L1107.2,634.3 M459.5,307.0 L500.0,330.4 M1066.7,704.4 L1107.2,727.8 M945.3,868.0 L985.7,891.4 M904.8,891.4 L945.3,914.7 M864.3,914.7 L904.8,938.1 M823.8,938.1 L864.3,961.5 M-66.7,517.4 L-26.2,540.8 M-107.2,587.5 L-66.7,610.9 M-107.2,727.8 L-66.7,751.1 M338.0,984.9 L378.5,1008.2 M-66.7,797.9 L-26.2,821.2 M216.6,961.5 L257.1,984.9"/>

<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.2" data-role="decor" d="M-66.7,517.4 L-107.2,540.8 M-107.2,634.3 L-147.7,657.6 M-107.2,681.0 L-147.7,704.4 M702.4,307.0 L661.9,330.4 M378.5,1008.2 L338.0,1031.6 M1147.7,610.9 L1107.2,634.3 M1147.7,657.6 L1107.2,681.0 M1147.7,704.4 L1107.2,727.8 M1026.2,868.0 L985.7,891.4 M904.8,938.1 L864.3,961.5 M864.3,961.5 L823.8,984.9 M1066.7,517.4 L1107.2,540.8 M1107.2,634.3 L1147.7,657.6 M1107.2,681.0 L1147.7,704.4 M297.5,307.0 L338.0,330.4 M-66.7,470.7 L-26.2,494.0 M742.9,984.9 L783.3,1008.2 M621.4,1008.2 L661.9,1031.6 M-147.7,610.9 L-107.2,634.3 M-147.7,657.6 L-107.2,681.0 M-147.7,704.4 L-107.2,727.8"/>



<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.1" data-role="decor" d="M-228.6,610.9 L-269.1,634.3 M-228.6,657.6 L-269.1,681.0 M1269.1,634.3 L1228.6,657.6 M1269.1,681.0 L1228.6,704.4 M661.9,1078.3 L621.4,1101.7 M1228.6,610.9 L1269.1,634.3 M1228.6,657.6 L1269.1,681.0 M1228.6,704.4 L1269.1,727.8 M-269.1,587.5 L-228.6,610.9 M-269.1,634.3 L-228.6,657.6 M-269.1,681.0 L-228.6,704.4"/>







<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.3" data-role="decor" d="M297.5,353.8 L257.1,377.2 M14.2,517.4 L-26.2,540.8 M-26.2,587.5 L-66.7,610.9 M500.0,330.4 L459.5,353.8 M580.9,330.4 L540.4,353.8 M-26.2,727.8 L-66.7,751.1 M14.2,797.9 L-26.2,821.2 M823.8,377.2 L783.3,400.5 M864.3,400.5 L823.8,423.9 M985.7,470.7 L945.3,494.0 M257.1,938.1 L216.6,961.5 M1066.7,564.1 L1026.2,587.5 M702.4,961.5 L661.9,984.9 M945.3,868.0 L904.8,891.4 M904.8,891.4 L864.3,914.7 M864.3,914.7 L823.8,938.1 M702.4,353.8 L742.9,377.2 M985.7,517.4 L1026.2,540.8 M1026.2,587.5 L1066.7,610.9 M500.0,330.4 L540.4,353.8 M419.0,330.4 L459.5,353.8 M1026.2,727.8 L1066.7,751.1 M985.7,797.9 L1026.2,821.2 M176.1,377.2 L216.6,400.5 M135.6,400.5 L176.1,423.9 M14.2,470.7 L54.6,494.0 M742.9,938.1 L783.3,961.5 M-66.7,564.1 L-26.2,587.5 M297.5,961.5 L338.0,984.9 M54.6,868.0 L95.1,891.4 M95.1,891.4 L135.6,914.7 M135.6,914.7 L176.1,938.1"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.3" data-role="decor" d="M257.1,377.2 L216.6,400.5 M-26.2,634.3 L-66.7,657.6 M-26.2,681.0 L-66.7,704.4 M702.4,353.8 L661.9,377.2 M54.6,821.2 L14.2,844.6 M904.8,423.9 L864.3,447.3 M945.3,447.3 L904.8,470.7 M378.5,961.5 L338.0,984.9 M1066.7,610.9 L1026.2,634.3 M1066.7,657.6 L1026.2,681.0 M1066.7,704.4 L1026.2,727.8 M1026.2,774.5 L985.7,797.9 M742.9,377.2 L783.3,400.5 M1026.2,634.3 L1066.7,657.6 M1026.2,681.0 L1066.7,704.4 M297.5,353.8 L338.0,377.2 M945.3,821.2 L985.7,844.6 M95.1,423.9 L135.6,447.3 M54.6,447.3 L95.1,470.7 M621.4,961.5 L661.9,984.9 M-66.7,610.9 L-26.2,634.3 M-66.7,657.6 L-26.2,681.0 M-66.7,704.4 L-26.2,727.8 M-26.2,774.5 L14.2,797.9"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.3" data-role="decor" d="M216.6,400.5 L176.1,423.9 M176.1,423.9 L135.6,447.3 M135.6,447.3 L95.1,470.7 M95.1,470.7 L54.6,494.0 M14.2,564.1 L-26.2,587.5 M621.4,353.8 L580.9,377.2 M14.2,751.1 L-26.2,774.5 M742.9,377.2 L702.4,400.5 M135.6,868.0 L95.1,891.4 M338.0,938.1 L297.5,961.5 M540.4,961.5 L500.0,984.9 M985.7,797.9 L945.3,821.2 M783.3,400.5 L823.8,423.9 M823.8,423.9 L864.3,447.3 M864.3,447.3 L904.8,470.7 M904.8,470.7 L945.3,494.0 M985.7,564.1 L1026.2,587.5 M378.5,353.8 L419.0,377.2 M985.7,751.1 L1026.2,774.5 M257.1,377.2 L297.5,400.5 M864.3,868.0 L904.8,891.4 M661.9,938.1 L702.4,961.5 M459.5,961.5 L500.0,984.9 M14.2,797.9 L54.6,821.2"/>



<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.3" data-role="decor" d="M54.6,494.0 L14.2,517.4 M378.5,353.8 L338.0,377.2 M95.1,844.6 L54.6,868.0 M176.1,891.4 L135.6,914.7 M216.6,914.7 L176.1,938.1 M1026.2,540.8 L985.7,564.1 M459.5,961.5 L419.0,984.9 M621.4,961.5 L580.9,984.9 M742.9,938.1 L702.4,961.5 M945.3,494.0 L985.7,517.4 M621.4,353.8 L661.9,377.2 M904.8,844.6 L945.3,868.0 M823.8,891.4 L864.3,914.7 M783.3,914.7 L823.8,938.1 M-26.2,540.8 L14.2,564.1 M540.4,961.5 L580.9,984.9 M378.5,961.5 L419.0,984.9 M257.1,938.1 L297.5,961.5"/>











<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.3" data-role="decor" d="M419.0,330.4 L378.5,353.8 M661.9,330.4 L621.4,353.8 M1026.2,494.0 L985.7,517.4 M297.5,961.5 L257.1,984.9 M500.0,984.9 L459.5,1008.2 M580.9,984.9 L540.4,1008.2 M1066.7,751.1 L1026.2,774.5 M985.7,844.6 L945.3,868.0 M823.8,938.1 L783.3,961.5 M580.9,330.4 L621.4,353.8 M338.0,330.4 L378.5,353.8 M-26.2,494.0 L14.2,517.4 M702.4,961.5 L742.9,984.9 M500.0,984.9 L540.4,1008.2 M419.0,984.9 L459.5,1008.2 M-66.7,751.1 L-26.2,774.5 M14.2,844.6 L54.6,868.0 M176.1,938.1 L216.6,961.5"/>

<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.3" data-role="decor" d="M338.0,377.2 L297.5,400.5 M54.6,540.8 L14.2,564.1 M14.2,610.9 L-26.2,634.3 M14.2,657.6 L-26.2,681.0 M14.2,704.4 L-26.2,727.8 M54.6,774.5 L14.2,797.9 M783.3,400.5 L742.9,423.9 M945.3,494.0 L904.8,517.4 M297.5,914.7 L257.1,938.1 M1026.2,634.3 L985.7,657.6 M1026.2,681.0 L985.7,704.4 M661.9,938.1 L621.4,961.5 M904.8,844.6 L864.3,868.0 M864.3,868.0 L823.8,891.4 M823.8,891.4 L783.3,914.7 M661.9,377.2 L702.4,400.5 M945.3,540.8 L985.7,564.1 M985.7,610.9 L1026.2,634.3 M985.7,657.6 L1026.2,681.0 M985.7,704.4 L1026.2,727.8 M945.3,774.5 L985.7,797.9 M216.6,400.5 L257.1,423.9 M54.6,494.0 L95.1,517.4 M702.4,914.7 L742.9,938.1 M-26.2,634.3 L14.2,657.6 M-26.2,681.0 L14.2,704.4 M338.0,938.1 L378.5,961.5 M95.1,844.6 L135.6,868.0 M135.6,868.0 L176.1,891.4 M176.1,891.4 L216.6,914.7"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.3" data-role="decor" d="M297.5,400.5 L257.1,423.9 M95.1,517.4 L54.6,540.8 M419.0,377.2 L378.5,400.5 M580.9,377.2 L540.4,400.5 M54.6,727.8 L14.2,751.1 M257.1,891.4 L216.6,914.7 M985.7,564.1 L945.3,587.5 M702.4,914.7 L661.9,938.1 M702.4,400.5 L742.9,423.9 M904.8,517.4 L945.3,540.8 M580.9,377.2 L621.4,400.5 M419.0,377.2 L459.5,400.5 M945.3,727.8 L985.7,751.1 M742.9,891.4 L783.3,914.7 M14.2,564.1 L54.6,587.5 M297.5,914.7 L338.0,938.1"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.3" data-role="decor" d="M257.1,423.9 L216.6,447.3 M135.6,494.0 L95.1,517.4 M54.6,587.5 L14.2,610.9 M500.0,377.2 L459.5,400.5 M702.4,400.5 L661.9,423.9 M135.6,821.2 L95.1,844.6 M176.1,844.6 L135.6,868.0 M216.6,868.0 L176.1,891.4 M378.5,914.7 L338.0,938.1 M985.7,704.4 L945.3,727.8 M945.3,774.5 L904.8,797.9 M742.9,423.9 L783.3,447.3 M864.3,494.0 L904.8,517.4 M945.3,587.5 L985.7,610.9 M500.0,377.2 L540.4,400.5 M297.5,400.5 L338.0,423.9 M864.3,821.2 L904.8,844.6 M823.8,844.6 L864.3,868.0 M783.3,868.0 L823.8,891.4 M621.4,914.7 L661.9,938.1 M14.2,704.4 L54.6,727.8 M54.6,774.5 L95.1,797.9"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.4" data-role="decor" d="M216.6,447.3 L176.1,470.7 M176.1,470.7 L135.6,494.0 M54.6,634.3 L14.2,657.6 M54.6,681.0 L14.2,704.4 M945.3,540.8 L904.8,564.1 M985.7,610.9 L945.3,634.3 M985.7,657.6 L945.3,681.0 M621.4,914.7 L580.9,938.1 M742.9,891.4 L702.4,914.7 M783.3,447.3 L823.8,470.7 M823.8,470.7 L864.3,494.0 M945.3,634.3 L985.7,657.6 M945.3,681.0 L985.7,704.4 M54.6,540.8 L95.1,564.1 M14.2,610.9 L54.6,634.3 M14.2,657.6 L54.6,681.0 M378.5,914.7 L419.0,938.1 M257.1,891.4 L297.5,914.7"/>














<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.3" data-role="decor" d="M459.5,353.8 L419.0,377.2 M540.4,353.8 L500.0,377.2 M985.7,517.4 L945.3,540.8 M1026.2,587.5 L985.7,610.9 M1026.2,727.8 L985.7,751.1 M945.3,821.2 L904.8,844.6 M783.3,914.7 L742.9,938.1 M540.4,353.8 L580.9,377.2 M459.5,353.8 L500.0,377.2 M14.2,517.4 L54.6,540.8 M-26.2,587.5 L14.2,610.9 M-26.2,727.8 L14.2,751.1 M54.6,821.2 L95.1,844.6 M216.6,914.7 L257.1,938.1"/>

<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.4" data-role="decor" d="M378.5,400.5 L338.0,423.9 M95.1,564.1 L54.6,587.5 M95.1,751.1 L54.6,774.5 M742.9,423.9 L702.4,447.3 M904.8,517.4 L864.3,540.8 M459.5,914.7 L419.0,938.1 M540.4,914.7 L500.0,938.1 M904.8,797.9 L864.3,821.2 M783.3,868.0 L742.9,891.4 M621.4,400.5 L661.9,423.9 M904.8,564.1 L945.3,587.5 M904.8,751.1 L945.3,774.5 M257.1,423.9 L297.5,447.3 M95.1,517.4 L135.6,540.8 M540.4,914.7 L580.9,938.1 M459.5,914.7 L500.0,938.1 M95.1,797.9 L135.6,821.2 M216.6,868.0 L257.1,891.4"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.4" data-role="decor" d="M338.0,423.9 L297.5,447.3 M135.6,540.8 L95.1,564.1 M95.1,610.9 L54.6,634.3 M540.4,400.5 L500.0,423.9 M95.1,704.4 L54.6,727.8 M135.6,774.5 L95.1,797.9 M823.8,470.7 L783.3,494.0 M297.5,868.0 L257.1,891.4 M945.3,587.5 L904.8,610.9 M661.9,891.4 L621.4,914.7 M661.9,423.9 L702.4,447.3 M864.3,540.8 L904.8,564.1 M904.8,610.9 L945.3,634.3 M459.5,400.5 L500.0,423.9 M904.8,704.4 L945.3,727.8 M864.3,774.5 L904.8,797.9 M176.1,470.7 L216.6,494.0 M702.4,868.0 L742.9,891.4 M54.6,587.5 L95.1,610.9 M338.0,891.4 L378.5,914.7"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.4" data-role="decor" d="M297.5,447.3 L257.1,470.7 M95.1,657.6 L54.6,681.0 M661.9,423.9 L621.4,447.3 M176.1,797.9 L135.6,821.2 M257.1,844.6 L216.6,868.0 M419.0,891.4 L378.5,914.7 M945.3,634.3 L904.8,657.6 M945.3,681.0 L904.8,704.4 M702.4,447.3 L742.9,470.7 M904.8,657.6 L945.3,681.0 M338.0,423.9 L378.5,447.3 M823.8,797.9 L864.3,821.2 M742.9,844.6 L783.3,868.0 M580.9,891.4 L621.4,914.7 M54.6,634.3 L95.1,657.6 M54.6,681.0 L95.1,704.4"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.4" data-role="decor" d="M257.1,470.7 L216.6,494.0 M216.6,494.0 L176.1,517.4 M176.1,517.4 L135.6,540.8 M419.0,423.9 L378.5,447.3 M216.6,821.2 L176.1,844.6 M904.8,564.1 L864.3,587.5 M500.0,891.4 L459.5,914.7 M580.9,891.4 L540.4,914.7 M904.8,751.1 L864.3,774.5 M702.4,868.0 L661.9,891.4 M742.9,470.7 L783.3,494.0 M783.3,494.0 L823.8,517.4 M823.8,517.4 L864.3,540.8 M580.9,423.9 L621.4,447.3 M783.3,821.2 L823.8,844.6 M95.1,564.1 L135.6,587.5 M500.0,891.4 L540.4,914.7 M419.0,891.4 L459.5,914.7 M95.1,751.1 L135.6,774.5 M297.5,868.0 L338.0,891.4"/>















<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.4" data-role="decor" d="M459.5,400.5 L419.0,423.9 M621.4,400.5 L580.9,423.9 M783.3,447.3 L742.9,470.7 M864.3,494.0 L823.8,517.4 M338.0,891.4 L297.5,914.7 M945.3,727.8 L904.8,751.1 M864.3,821.2 L823.8,844.6 M823.8,844.6 L783.3,868.0 M540.4,400.5 L580.9,423.9 M378.5,400.5 L419.0,423.9 M216.6,447.3 L257.1,470.7 M135.6,494.0 L176.1,517.4 M661.9,891.4 L702.4,914.7 M54.6,727.8 L95.1,751.1 M135.6,821.2 L176.1,844.6 M176.1,844.6 L216.6,868.0"/>

<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.4" data-role="decor" d="M378.5,447.3 L338.0,470.7 M135.6,634.3 L95.1,657.6 M135.6,681.0 L95.1,704.4 M176.1,751.1 L135.6,774.5 M742.9,470.7 L702.4,494.0 M783.3,494.0 L742.9,517.4 M823.8,517.4 L783.3,540.8 M904.8,657.6 L864.3,681.0 M621.4,868.0 L580.9,891.4 M621.4,447.3 L661.9,470.7 M864.3,634.3 L904.8,657.6 M864.3,681.0 L904.8,704.4 M823.8,751.1 L864.3,774.5 M257.1,470.7 L297.5,494.0 M216.6,494.0 L257.1,517.4 M176.1,517.4 L216.6,540.8 M95.1,657.6 L135.6,681.0 M378.5,868.0 L419.0,891.4"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.5" data-role="decor" d="M338.0,470.7 L297.5,494.0 M216.6,540.8 L176.1,564.1 M459.5,447.3 L419.0,470.7 M216.6,774.5 L176.1,797.9 M257.1,797.9 L216.6,821.2 M297.5,821.2 L257.1,844.6 M864.3,587.5 L823.8,610.9 M864.3,727.8 L823.8,751.1 M661.9,470.7 L702.4,494.0 M783.3,540.8 L823.8,564.1 M540.4,447.3 L580.9,470.7 M783.3,774.5 L823.8,797.9 M742.9,797.9 L783.3,821.2 M702.4,821.2 L742.9,844.6 M135.6,587.5 L176.1,610.9 M135.6,727.8 L176.1,751.1"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.5" data-role="decor" d="M297.5,494.0 L257.1,517.4 M257.1,517.4 L216.6,540.8 M176.1,610.9 L135.6,634.3 M540.4,447.3 L500.0,470.7 M176.1,704.4 L135.6,727.8 M661.9,844.6 L621.4,868.0 M702.4,494.0 L742.9,517.4 M742.9,517.4 L783.3,540.8 M823.8,610.9 L864.3,634.3 M459.5,447.3 L500.0,470.7 M823.8,704.4 L864.3,727.8 M338.0,844.6 L378.5,868.0"/>


<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.4" data-role="decor" d="M176.1,564.1 L135.6,587.5 M621.4,447.3 L580.9,470.7 M338.0,844.6 L297.5,868.0 M459.5,868.0 L419.0,891.4 M540.4,868.0 L500.0,891.4 M823.8,564.1 L864.3,587.5 M378.5,447.3 L419.0,470.7 M661.9,844.6 L702.4,868.0 M540.4,868.0 L580.9,891.4 M459.5,868.0 L500.0,891.4"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.4" data-role="decor" d="M135.6,587.5 L95.1,610.9 M580.9,423.9 L540.4,447.3 M135.6,727.8 L95.1,751.1 M702.4,447.3 L661.9,470.7 M864.3,774.5 L823.8,797.9 M864.3,587.5 L904.8,610.9 M419.0,423.9 L459.5,447.3 M864.3,727.8 L904.8,751.1 M297.5,447.3 L338.0,470.7 M135.6,774.5 L176.1,797.9"/>











<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.4" data-role="decor" d="M500.0,423.9 L459.5,447.3 M864.3,540.8 L823.8,564.1 M378.5,868.0 L338.0,891.4 M904.8,610.9 L864.3,634.3 M904.8,704.4 L864.3,727.8 M823.8,797.9 L783.3,821.2 M783.3,821.2 L742.9,844.6 M742.9,844.6 L702.4,868.0 M500.0,423.9 L540.4,447.3 M135.6,540.8 L176.1,564.1 M621.4,868.0 L661.9,891.4 M95.1,610.9 L135.6,634.3 M95.1,704.4 L135.6,727.8 M176.1,797.9 L216.6,821.2 M216.6,821.2 L257.1,844.6 M257.1,844.6 L297.5,868.0"/>

<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.5" data-role="decor" d="M419.0,470.7 L378.5,494.0 M823.8,564.1 L783.3,587.5 M580.9,844.6 L540.4,868.0 M783.3,774.5 L742.9,797.9 M742.9,797.9 L702.4,821.2 M580.9,470.7 L621.4,494.0 M176.1,564.1 L216.6,587.5 M419.0,844.6 L459.5,868.0 M216.6,774.5 L257.1,797.9 M257.1,797.9 L297.5,821.2"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.5" data-role="decor" d="M378.5,494.0 L338.0,517.4 M257.1,564.1 L216.6,587.5 M216.6,634.3 L176.1,657.6 M216.6,681.0 L176.1,704.4 M297.5,774.5 L257.1,797.9 M338.0,797.9 L297.5,821.2 M823.8,657.6 L783.3,681.0 M621.4,821.2 L580.9,844.6 M621.4,494.0 L661.9,517.4 M742.9,564.1 L783.3,587.5 M783.3,634.3 L823.8,657.6 M783.3,681.0 L823.8,704.4 M702.4,774.5 L742.9,797.9 M661.9,797.9 L702.4,821.2 M176.1,657.6 L216.6,681.0 M378.5,821.2 L419.0,844.6"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.5" data-role="decor" d="M338.0,517.4 L297.5,540.8 M297.5,540.8 L257.1,564.1 M621.4,494.0 L580.9,517.4 M459.5,821.2 L419.0,844.6 M661.9,517.4 L702.4,540.8 M702.4,540.8 L742.9,564.1 M378.5,494.0 L419.0,517.4 M540.4,821.2 L580.9,844.6"/>


<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.5" data-role="decor" d="M216.6,587.5 L176.1,610.9 M580.9,470.7 L540.4,494.0 M216.6,727.8 L176.1,751.1 M702.4,494.0 L661.9,517.4 M742.9,517.4 L702.4,540.8 M783.3,540.8 L742.9,564.1 M378.5,821.2 L338.0,844.6 M500.0,844.6 L459.5,868.0 M783.3,587.5 L823.8,610.9 M419.0,470.7 L459.5,494.0 M783.3,727.8 L823.8,751.1 M297.5,494.0 L338.0,517.4 M257.1,517.4 L297.5,540.8 M216.6,540.8 L257.1,564.1 M621.4,821.2 L661.9,844.6 M500.0,844.6 L540.4,868.0"/>









<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.3" data-role="decor" d="M661.9,377.2 L621.4,400.5 M95.1,797.9 L54.6,821.2 M823.8,423.9 L783.3,447.3 M864.3,447.3 L823.8,470.7 M904.8,470.7 L864.3,494.0 M419.0,938.1 L378.5,961.5 M500.0,938.1 L459.5,961.5 M580.9,938.1 L540.4,961.5 M985.7,751.1 L945.3,774.5 M338.0,377.2 L378.5,400.5 M904.8,797.9 L945.3,821.2 M176.1,423.9 L216.6,447.3 M135.6,447.3 L176.1,470.7 M95.1,470.7 L135.6,494.0 M580.9,938.1 L621.4,961.5 M500.0,938.1 L540.4,961.5 M419.0,938.1 L459.5,961.5 M14.2,751.1 L54.6,774.5"/>



<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.5" data-role="decor" d="M500.0,470.7 L459.5,494.0 M257.1,751.1 L216.6,774.5 M823.8,610.9 L783.3,634.3 M823.8,704.4 L783.3,727.8 M500.0,470.7 L540.4,494.0 M742.9,751.1 L783.3,774.5 M176.1,610.9 L216.6,634.3 M176.1,704.4 L216.6,727.8"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.5" data-role="decor" d="M459.5,494.0 L419.0,517.4 M540.4,494.0 L500.0,517.4 M257.1,704.4 L216.6,727.8 M661.9,517.4 L621.4,540.8 M742.9,751.1 L702.4,774.5 M702.4,774.5 L661.9,797.9 M540.4,494.0 L580.9,517.4 M459.5,494.0 L500.0,517.4 M742.9,704.4 L783.3,727.8 M338.0,517.4 L378.5,540.8 M257.1,751.1 L297.5,774.5 M297.5,774.5 L338.0,797.9"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.6" data-role="decor" d="M419.0,517.4 L378.5,540.8 M257.1,657.6 L216.6,681.0 M297.5,727.8 L257.1,751.1 M580.9,797.9 L540.4,821.2 M580.9,517.4 L621.4,540.8 M742.9,657.6 L783.3,681.0 M702.4,727.8 L742.9,751.1 M419.0,797.9 L459.5,821.2"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.6" data-role="decor" d="M378.5,540.8 L338.0,564.1 M338.0,564.1 L297.5,587.5 M500.0,517.4 L459.5,540.8 M580.9,517.4 L540.4,540.8 M742.9,704.4 L702.4,727.8 M621.4,540.8 L661.9,564.1 M661.9,564.1 L702.4,587.5 M500.0,517.4 L540.4,540.8 M419.0,517.4 L459.5,540.8 M257.1,704.4 L297.5,727.8"/>

<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.6" data-role="decor" d="M297.5,587.5 L257.1,610.9 M338.0,751.1 L297.5,774.5 M378.5,774.5 L338.0,797.9 M500.0,797.9 L459.5,821.2 M702.4,587.5 L742.9,610.9 M661.9,751.1 L702.4,774.5 M621.4,774.5 L661.9,797.9 M500.0,797.9 L540.4,821.2"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.6" data-role="decor" d="M257.1,610.9 L216.6,634.3 M702.4,540.8 L661.9,564.1 M742.9,564.1 L702.4,587.5 M419.0,797.9 L378.5,821.2 M783.3,634.3 L742.9,657.6 M783.3,681.0 L742.9,704.4 M742.9,610.9 L783.3,634.3 M297.5,540.8 L338.0,564.1 M257.1,564.1 L297.5,587.5 M580.9,797.9 L621.4,821.2 M216.6,634.3 L257.1,657.6 M216.6,681.0 L257.1,704.4"/>

<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.5" data-role="decor" d="M176.1,657.6 L135.6,681.0 M661.9,470.7 L621.4,494.0 M419.0,844.6 L378.5,868.0 M864.3,634.3 L823.8,657.6 M864.3,681.0 L823.8,704.4 M823.8,751.1 L783.3,774.5 M702.4,821.2 L661.9,844.6 M823.8,657.6 L864.3,681.0 M338.0,470.7 L378.5,494.0 M580.9,844.6 L621.4,868.0 M135.6,634.3 L176.1,657.6 M135.6,681.0 L176.1,704.4 M176.1,751.1 L216.6,774.5 M297.5,821.2 L338.0,844.6"/>













<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.6" data-role="decor" d="M459.5,540.8 L419.0,564.1 M338.0,704.4 L297.5,727.8 M540.4,540.8 L580.9,564.1 M661.9,704.4 L702.4,727.8"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.6" data-role="decor" d="M419.0,564.1 L378.5,587.5 M378.5,587.5 L338.0,610.9 M338.0,657.6 L297.5,681.0 M702.4,634.3 L661.9,657.6 M702.4,681.0 L661.9,704.4 M580.9,564.1 L621.4,587.5 M621.4,587.5 L661.9,610.9 M661.9,657.6 L702.4,681.0 M297.5,634.3 L338.0,657.6 M297.5,681.0 L338.0,704.4"/>

<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.6" data-role="decor" d="M338.0,610.9 L297.5,634.3 M540.4,540.8 L500.0,564.1 M378.5,727.8 L338.0,751.1 M419.0,751.1 L378.5,774.5 M661.9,610.9 L702.4,634.3 M459.5,540.8 L500.0,564.1 M621.4,727.8 L661.9,751.1 M580.9,751.1 L621.4,774.5"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.6" data-role="decor" d="M297.5,634.3 L257.1,657.6 M621.4,540.8 L580.9,564.1 M742.9,657.6 L702.4,681.0 M702.4,727.8 L661.9,751.1 M661.9,751.1 L621.4,774.5 M702.4,634.3 L742.9,657.6 M378.5,540.8 L419.0,564.1 M257.1,657.6 L297.5,681.0 M297.5,727.8 L338.0,751.1 M338.0,751.1 L378.5,774.5"/>















<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.7" data-role="decor" d="M500.0,564.1 L459.5,587.5 M661.9,610.9 L621.4,634.3 M500.0,564.1 L540.4,587.5 M338.0,610.9 L378.5,634.3"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.7" data-role="decor" d="M459.5,587.5 L419.0,610.9 M419.0,704.4 L378.5,727.8 M540.4,727.8 L500.0,751.1 M540.4,587.5 L580.9,610.9 M580.9,704.4 L621.4,727.8 M459.5,727.8 L500.0,751.1"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.7" data-role="decor" d="M419.0,610.9 L378.5,634.3 M580.9,610.9 L621.4,634.3"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.7" data-role="decor" d="M378.5,634.3 L338.0,657.6 M378.5,681.0 L338.0,704.4 M621.4,587.5 L580.9,610.9 M621.4,634.3 L661.9,657.6 M621.4,681.0 L661.9,704.4 M378.5,587.5 L419.0,610.9"/>

<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.6" data-role="decor" d="M297.5,681.0 L257.1,704.4 M742.9,610.9 L702.4,634.3 M621.4,774.5 L580.9,797.9 M702.4,681.0 L742.9,704.4 M257.1,610.9 L297.5,634.3 M378.5,774.5 L419.0,797.9"/>













<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.7" data-role="decor" d="M580.9,564.1 L540.4,587.5 M500.0,751.1 L459.5,774.5 M661.9,704.4 L621.4,727.8 M621.4,727.8 L580.9,751.1 M419.0,564.1 L459.5,587.5 M500.0,751.1 L540.4,774.5 M338.0,704.4 L378.5,727.8 M378.5,727.8 L419.0,751.1"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.7" data-role="decor" d="M540.4,587.5 L500.0,610.9 M621.4,681.0 L580.9,704.4 M459.5,587.5 L500.0,610.9 M378.5,681.0 L419.0,704.4"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.8" data-role="decor" d="M500.0,610.9 L459.5,634.3 M459.5,681.0 L419.0,704.4 M500.0,610.9 L540.4,634.3 M540.4,681.0 L580.9,704.4"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.8" data-role="decor" d="M459.5,634.3 L419.0,657.6 M540.4,634.3 L580.9,657.6"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.7" data-role="decor" d="M419.0,657.6 L378.5,681.0 M621.4,634.3 L580.9,657.6 M580.9,704.4 L540.4,727.8 M580.9,657.6 L621.4,681.0 M378.5,634.3 L419.0,657.6 M419.0,704.4 L459.5,727.8"/>














<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.6" data-role="decor" d="M661.9,564.1 L621.4,587.5 M702.4,587.5 L661.9,610.9 M459.5,774.5 L419.0,797.9 M540.4,774.5 L500.0,797.9 M338.0,564.1 L378.5,587.5 M297.5,587.5 L338.0,610.9 M540.4,774.5 L580.9,797.9 M459.5,774.5 L500.0,797.9"/>

<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.7" data-role="decor" d="M580.9,610.9 L540.4,634.3 M419.0,610.9 L459.5,634.3"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.8" data-role="decor" d="M540.4,634.3 L500.0,657.6 M459.5,634.3 L500.0,657.6"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.8" data-role="decor" d="M500.0,657.6 L459.5,681.0 M500.0,657.6 L540.4,681.0"/>


















<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.8" data-role="decor" d="M580.9,657.6 L540.4,681.0 M419.0,657.6 L459.5,681.0"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.8" data-role="decor" d="M540.4,681.0 L500.0,704.4 M459.5,681.0 L500.0,704.4"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.8" data-role="decor" d="M500.0,704.4 L459.5,727.8 M500.0,704.4 L540.4,727.8"/>
<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.7" data-role="decor" d="M459.5,727.8 L419.0,751.1 M661.9,657.6 L621.4,681.0 M540.4,727.8 L580.9,751.1 M338.0,657.6 L378.5,681.0"/>












<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.5" data-role="decor" d="M783.3,587.5 L742.9,610.9 M540.4,821.2 L500.0,844.6 M783.3,727.8 L742.9,751.1 M661.9,797.9 L621.4,821.2 M216.6,587.5 L257.1,610.9 M459.5,821.2 L500.0,844.6 M216.6,727.8 L257.1,751.1 M338.0,797.9 L378.5,821.2"/>

























<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.7" data-role="decor" d="M580.9,751.1 L540.4,774.5 M419.0,751.1 L459.5,774.5"/>







































































































































































<path class="s-grid" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0.1" data-role="decor" d="M580.9,1125.1 L540.4,1148.5 M500.0,1125.1 L540.4,1148.5"/>














































































































































































































































































































































































































































































<path class="f-surface-2 s-surface-2" d="M574.2,852.4 L564.3,856.8 L564.3,876.3 L574.2,871.9 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M564.3,856.8 L552.8,859.5 L552.8,879.0 L564.3,876.3 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M552.8,859.5 L540.4,860.5 L540.4,880.0 L552.8,879.0 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M540.4,860.5 L528.1,859.5 L528.1,879.0 L540.4,880.0 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-1 s-surface-1" d="M528.1,859.5 L516.6,856.8 L516.6,876.3 L528.1,879.0 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-1 s-surface-1" d="M516.6,856.8 L506.7,852.4 L506.7,871.9 L516.6,876.3 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-1 s-surface-1" d="M506.7,852.4 L142.4,642.1 L142.4,661.5 L506.7,871.9 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-1 s-surface-1" d="M142.4,642.1 L134.8,636.4 L134.8,655.8 L142.4,661.5 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-1 s-surface-1" d="M134.8,636.4 L130.0,629.7 L130.0,649.2 L134.8,655.8 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-1 s-surface-1" d="M130.0,629.7 L128.4,622.6 L128.4,642.1 L130.0,649.2 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M871.5,669.3 L869.9,676.5 L869.9,695.9 L871.5,688.8 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M869.9,676.5 L865.1,683.1 L865.1,702.6 L869.9,695.9 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M865.1,683.1 L857.6,688.8 L857.6,708.3 L865.1,702.6 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M857.6,688.8 L574.2,852.4 L574.2,871.9 L857.6,708.3 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M574.2,871.9 L564.3,876.3" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M564.3,876.3 L552.8,879.0" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M552.8,879.0 L540.4,880.0" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M540.4,880.0 L528.1,879.0" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M528.1,879.0 L516.6,876.3" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M516.6,876.3 L506.7,871.9" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M506.7,871.9 L142.4,661.5" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M142.4,661.5 L134.8,655.8" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M134.8,655.8 L130.0,649.2" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M130.0,649.2 L128.4,642.1" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M871.5,688.8 L869.9,695.9" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M869.9,695.9 L865.1,702.6" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M865.1,702.6 L857.6,708.3" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M857.6,708.3 L574.2,871.9" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M128.4,642.1 L128.4,622.6" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M871.5,688.8 L871.5,669.3" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-0 s-ink" d="M574.2,852.4 L564.3,856.8 L552.8,859.5 L540.4,860.5 L528.1,859.5 L516.6,856.8 L506.7,852.4 L142.4,642.1 L134.8,636.4 L130.0,629.7 L128.4,622.6 L130.0,615.4 L134.8,608.8 L142.4,603.1 L425.7,439.5 L435.6,435.1 L447.1,432.4 L459.5,431.4 L471.8,432.4 L483.3,435.1 L493.2,439.5 L857.6,649.8 L865.1,655.6 L869.9,662.2 L871.5,669.3 L869.9,676.5 L865.1,683.1 L857.6,688.8 Z" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M452.7,416.1 L439.2,423.9 L439.2,509.6 L452.7,501.8 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-1 s-surface-1" d="M439.2,423.9 L419.0,412.2 L419.0,497.9 L439.2,509.6 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M452.7,501.8 L439.2,509.6" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M439.2,509.6 L419.0,497.9" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M452.7,501.8 L452.7,416.1" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M439.2,509.6 L439.2,423.9" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M419.0,497.9 L419.0,412.2" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-0 s-ink" d="M432.5,404.4 L452.7,416.1 L439.2,423.9 L419.0,412.2 Z" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M722.6,571.9 L709.1,579.7 L709.1,665.4 L722.6,657.6 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-1 s-surface-1" d="M709.1,579.7 L688.9,568.0 L688.9,653.7 L709.1,665.4 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M722.6,657.6 L709.1,665.4" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M709.1,665.4 L688.9,653.7" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M722.6,657.6 L722.6,571.9" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M709.1,665.4 L709.1,579.7" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M688.9,653.7 L688.9,568.0" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-0 s-ink" d="M702.4,560.3 L722.6,571.9 L709.1,579.7 L688.9,568.0 Z" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M742.9,353.8 L742.0,347.3 L762.3,335.6 L763.1,342.1 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M762.3,335.6 L763.1,342.1" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-1 s-surface-1" d="M742.0,347.3 L739.6,340.5 L759.9,328.8 L762.3,335.6 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M759.9,328.8 L762.3,335.6" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-1 s-surface-1" d="M739.6,340.5 L735.9,334.0 L756.1,322.3 L759.9,328.8 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M756.1,322.3 L759.9,328.8" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-1 s-surface-1" d="M735.9,334.0 L731.2,328.5 L751.4,316.9 L756.1,322.3 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M751.4,316.9 L756.1,322.3" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-0 s-surface-0" d="M731.2,328.5 L726.0,324.6 L746.2,312.9 L751.4,316.9 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M746.2,312.9 L751.4,316.9" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-0 s-surface-0" d="M726.0,324.6 L395.4,133.7 L415.6,122.0 L746.2,312.9 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M415.6,122.0 L746.2,312.9" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-0 s-surface-0" d="M395.4,133.7 L390.2,131.6 L410.4,120.0 L415.6,122.0 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M410.4,120.0 L415.6,122.0" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-1 s-surface-1" d="M390.2,131.6 L385.5,131.7 L405.7,120.0 L410.4,120.0 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M405.7,120.0 L410.4,120.0" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M739.6,636.1 L742.0,632.0 L762.3,620.3 L759.9,624.4 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M762.3,620.3 L759.9,624.4" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M742.0,632.0 L742.9,626.5 L763.1,614.8 L762.3,620.3 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M763.1,614.8 L762.3,620.3" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M742.9,626.5 L742.9,353.8 L763.1,342.1 L763.1,614.8 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M763.1,342.1 L763.1,614.8" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M385.5,131.7 L405.7,120.0" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M739.6,636.1 L759.9,624.4" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-0 s-ink" d="M742.9,353.8 L742.0,347.3 L739.6,340.5 L735.9,334.0 L731.2,328.5 L726.0,324.6 L395.4,133.7 L390.2,131.6 L385.5,131.7 L381.7,133.8 L379.3,137.9 L378.5,143.4 L378.5,416.1 L379.3,422.6 L381.7,429.4 L385.5,435.9 L390.2,441.4 L395.4,445.3 L726.0,636.2 L731.2,638.3 L735.9,638.2 L739.6,636.1 L742.0,632.0 L742.9,626.5 Z" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-1 s-ink" d="M729.4,353.8 L728.6,348.9 L726.4,343.8 L723.1,339.4 L719.2,336.3 L402.1,153.2 L398.2,151.8 L395.0,152.5 L392.8,155.0 L392.0,159.0 L392.0,416.1 L392.8,421.0 L395.0,426.1 L398.2,430.5 L402.1,433.6 L719.2,616.7 L723.1,618.1 L726.4,617.4 L728.6,614.9 L729.4,610.9 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-ink" d="M526.9,259.5 L526.4,256.9 L524.9,254.3 L522.9,252.5 L416.3,191.0 L414.3,190.4 L412.8,191.3 L412.2,193.3 L412.2,193.3 L412.8,195.9 L414.3,198.5 L416.3,200.3 L522.9,261.9 L524.9,262.4 L526.4,261.5 L526.9,259.5 Z" stroke="none" stroke-width="0.5" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-3" d="M715.9,369.4 L715.4,367.2 L714.2,365.0 L712.5,363.5 L618.0,309.0 L616.3,308.5 L615.1,309.3 L614.7,310.9 L614.7,310.9 L615.1,313.1 L616.3,315.3 L618.0,316.8 L712.5,371.3 L714.2,371.8 L715.4,371.1 L715.9,369.4 Z" stroke="none" stroke-width="0.5" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M405.5,213.6 L729.4,400.5" fill="none" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-0 s-ink" d="M702.4,422.0 L701.6,417.0 L699.4,412.0 L696.1,407.6 L692.2,404.4 L422.4,248.6 L418.5,247.3 L415.2,247.9 L413.0,250.4 L412.2,254.5 L412.2,272.0 L413.0,276.9 L415.2,282.0 L418.5,286.4 L422.4,289.5 L692.2,445.3 L696.1,446.7 L699.4,446.0 L701.6,443.5 L702.4,439.5 Z" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-0 s-ink" d="M438.6,278.6 L437.4,273.8 L434.4,269.5 L430.6,267.4 L427.6,268.1 L426.4,271.6 L427.6,276.4 L430.6,280.7 L434.4,282.9 L437.4,282.1 Z" stroke-width="0.7" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-ink" transform="matrix(3.3 1.9 0.0 3.8 459.5 297.7) translate(0.0 0)" d="M1.2 0.0C1.7 0.0 2.0 -0.1 2.1 -0.4H2.1V0.0H2.8V-2.0C2.8 -2.8 2.1 -3.1 1.5 -3.1C0.9 -3.1 0.4 -2.8 0.3 -2.3L0.9 -2.1C1.0 -2.3 1.2 -2.5 1.5 -2.5C1.9 -2.5 2.1 -2.3 2.1 -2.0V-2.0C2.1 -1.8 1.9 -1.8 1.3 -1.7C0.7 -1.7 0.2 -1.5 0.2 -0.8C0.2 -0.2 0.6 0.0 1.2 0.0ZM1.4 -0.4C1.1 -0.4 0.9 -0.6 0.9 -0.8C0.9 -1.1 1.1 -1.2 1.4 -1.3C1.6 -1.3 2.0 -1.3 2.1 -1.4V-1.1C2.1 -0.7 1.8 -0.4 1.4 -0.4ZM4.1 0.0C4.3 0.0 4.5 -0.1 4.5 -0.3C4.5 -0.6 4.3 -0.8 4.1 -0.8C3.8 -0.8 3.6 -0.6 3.6 -0.3C3.6 -0.1 3.8 0.0 4.1 0.0ZM6.7 0.0C7.3 0.0 7.9 -0.3 8.0 -0.9L7.3 -1.0C7.2 -0.7 7.0 -0.5 6.7 -0.5C6.2 -0.5 5.9 -0.9 5.9 -1.5C5.9 -2.0 6.2 -2.5 6.7 -2.5C7.0 -2.5 7.2 -2.3 7.3 -2.0L8.0 -2.1C7.8 -2.7 7.3 -3.1 6.7 -3.1C5.8 -3.1 5.2 -2.4 5.2 -1.5C5.2 -0.5 5.8 0.0 6.7 0.0ZM9.9 0.0C10.8 0.0 11.4 -0.5 11.4 -1.5C11.4 -2.4 10.8 -3.1 9.9 -3.1C9.0 -3.1 8.5 -2.4 8.5 -1.5C8.5 -0.5 9.0 0.0 9.9 0.0ZM9.9 -0.5C9.4 -0.5 9.2 -0.9 9.2 -1.5C9.2 -2.0 9.4 -2.5 9.9 -2.5C10.4 -2.5 10.7 -2.0 10.7 -1.5C10.7 -0.9 10.4 -0.5 9.9 -0.5ZM12.0 0.0H12.7V-1.8C12.7 -2.2 13.0 -2.5 13.3 -2.5C13.6 -2.5 13.8 -2.3 13.8 -1.9V0.0H14.5V-1.9C14.5 -2.2 14.7 -2.5 15.1 -2.5C15.3 -2.5 15.6 -2.3 15.6 -1.9V0.0H16.3V-2.0C16.3 -2.7 15.9 -3.1 15.3 -3.1C14.9 -3.1 14.5 -2.8 14.3 -2.4C14.2 -2.8 14.0 -3.1 13.6 -3.1C13.2 -3.1 12.9 -2.9 12.7 -2.4L12.7 -3.0H12.0Z" stroke="none"/>
<path class="f-surface-3" d="M682.1,419.2 L681.8,417.5 L680.8,415.8 L679.4,414.6 L617.4,378.7 L616.0,378.4 L615.0,378.9 L614.7,380.3 L614.7,380.3 L615.0,382.0 L616.0,383.8 L617.4,385.0 L679.4,420.8 L680.8,421.2 L681.8,420.6 L682.1,419.2 Z" stroke="none" stroke-width="0.5" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-0 s-ink" d="M702.4,472.6 L701.6,467.7 L699.4,462.6 L696.1,458.2 L692.2,455.1 L422.4,299.3 L418.5,297.9 L415.2,298.5 L413.0,301.1 L412.2,305.1 L412.2,322.6 L413.0,327.5 L415.2,332.6 L418.5,337.0 L422.4,340.2 L692.2,496.0 L696.1,497.3 L699.4,496.7 L701.6,494.2 L702.4,490.1 Z" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-0 s-ink" d="M438.6,329.2 L437.4,324.5 L434.4,320.2 L430.6,318.0 L427.6,318.8 L426.4,322.2 L427.6,327.0 L430.6,331.3 L434.4,333.5 L437.4,332.7 Z" stroke-width="0.7" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-ink" transform="matrix(3.3 1.9 0.0 3.8 459.5 348.3) translate(0.0 0)" d="M1.5 0.0C2.3 0.0 2.8 -0.3 2.8 -0.9C2.8 -1.3 2.5 -1.6 1.9 -1.7L1.4 -1.8C1.1 -1.9 1.0 -2.0 1.0 -2.2C1.0 -2.4 1.2 -2.5 1.5 -2.5C1.8 -2.5 2.0 -2.4 2.1 -2.1L2.7 -2.3C2.6 -2.7 2.2 -3.1 1.5 -3.1C0.8 -3.1 0.3 -2.7 0.3 -2.1C0.3 -1.7 0.6 -1.4 1.1 -1.3L1.7 -1.2C1.9 -1.1 2.1 -1.0 2.1 -0.8C2.1 -0.6 1.9 -0.4 1.5 -0.4C1.2 -0.4 0.9 -0.6 0.9 -0.9L0.2 -0.8C0.3 -0.2 0.8 0.0 1.5 0.0ZM4.1 -1.7C4.1 -2.2 4.4 -2.4 4.8 -2.4C5.1 -2.4 5.4 -2.2 5.4 -1.8V0.0H6.1V-1.9C6.1 -2.6 5.7 -3.1 5.0 -3.1C4.6 -3.1 4.3 -2.8 4.1 -2.4V-4.0H3.4V0.0H4.1ZM8.2 0.0C9.1 0.0 9.6 -0.5 9.6 -1.5C9.6 -2.4 9.1 -3.1 8.2 -3.1C7.3 -3.1 6.7 -2.4 6.7 -1.5C6.7 -0.5 7.3 0.0 8.2 0.0ZM8.2 -0.5C7.7 -0.5 7.4 -0.9 7.4 -1.5C7.4 -2.0 7.7 -2.5 8.2 -2.5C8.7 -2.5 8.9 -2.0 8.9 -1.5C8.9 -0.9 8.7 -0.5 8.2 -0.5ZM10.2 1.1H11.0V-0.4H11.0C11.1 -0.2 11.3 0.0 11.9 0.0C12.6 0.0 13.1 -0.5 13.1 -1.5C13.1 -2.5 12.6 -3.1 11.9 -3.1C11.3 -3.1 11.1 -2.7 11.0 -2.5H10.9V-3.0H10.2ZM11.7 -0.5C11.2 -0.5 10.9 -0.9 10.9 -1.5C10.9 -2.1 11.2 -2.5 11.7 -2.5C12.2 -2.5 12.4 -2.0 12.4 -1.5C12.4 -0.9 12.1 -0.5 11.7 -0.5ZM14.3 0.0C14.5 0.0 14.7 -0.1 14.7 -0.3C14.7 -0.6 14.5 -0.8 14.3 -0.8C14.0 -0.8 13.8 -0.6 13.8 -0.3C13.8 -0.1 14.0 0.0 14.3 0.0ZM15.5 0.0H16.2V-3.0H15.5ZM15.9 -3.4C16.1 -3.4 16.3 -3.6 16.3 -3.8C16.3 -4.1 16.1 -4.2 15.9 -4.2C15.7 -4.2 15.5 -4.1 15.5 -3.8C15.5 -3.6 15.7 -3.4 15.9 -3.4ZM18.3 0.0C19.2 0.0 19.8 -0.5 19.8 -1.5C19.8 -2.4 19.2 -3.1 18.3 -3.1C17.4 -3.1 16.9 -2.4 16.9 -1.5C16.9 -0.5 17.4 0.0 18.3 0.0ZM18.3 -0.5C17.8 -0.5 17.6 -0.9 17.6 -1.5C17.6 -2.0 17.8 -2.5 18.3 -2.5C18.8 -2.5 19.1 -2.0 19.1 -1.5C19.1 -0.9 18.8 -0.5 18.3 -0.5Z" stroke="none"/>
<path class="f-surface-3" d="M682.1,469.9 L681.8,468.1 L680.8,466.4 L679.4,465.2 L617.4,429.4 L616.0,429.0 L615.0,429.6 L614.7,430.9 L614.7,430.9 L615.0,432.7 L616.0,434.4 L617.4,435.6 L679.4,471.4 L680.8,471.8 L681.8,471.2 L682.1,469.9 Z" stroke="none" stroke-width="0.5" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-accent-tint s-accent" d="M702.4,523.2 L701.6,518.3 L699.4,513.3 L696.1,508.8 L692.2,505.7 L422.4,349.9 L418.5,348.5 L415.2,349.2 L413.0,351.7 L412.2,355.7 L412.2,373.3 L413.0,378.2 L415.2,383.2 L418.5,387.7 L422.4,390.8 L692.2,546.6 L696.1,548.0 L699.4,547.3 L701.6,544.8 L702.4,540.8 Z" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-accent s-accent" d="M438.6,379.9 L437.4,375.1 L434.4,370.8 L430.6,368.6 L427.6,369.4 L426.4,372.9 L427.6,377.7 L430.6,382.0 L434.4,384.1 L437.4,383.3 Z" stroke-width="0.7" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-ink" transform="matrix(3.3 1.9 0.0 3.8 459.5 399.0) translate(0.0 0)" d="M1.7 1.2C2.5 1.2 3.1 0.8 3.1 0.0V-3.0H2.4V-2.5H2.3C2.2 -2.7 2.0 -3.1 1.5 -3.1C0.8 -3.1 0.2 -2.5 0.2 -1.5C0.2 -0.5 0.8 -0.0 1.5 -0.0C2.0 -0.0 2.2 -0.3 2.3 -0.5H2.4V0.0C2.4 0.4 2.1 0.6 1.6 0.6C1.2 0.6 1.0 0.4 0.9 0.2L0.3 0.5C0.5 0.9 0.9 1.2 1.7 1.2ZM1.7 -0.6C1.2 -0.6 0.9 -0.9 0.9 -1.5C0.9 -2.1 1.2 -2.5 1.7 -2.5C2.1 -2.5 2.4 -2.1 2.4 -1.5C2.4 -0.9 2.1 -0.6 1.7 -0.6ZM5.2 0.0C6.1 0.0 6.6 -0.5 6.6 -1.5C6.6 -2.4 6.1 -3.1 5.2 -3.1C4.3 -3.1 3.7 -2.4 3.7 -1.5C3.7 -0.5 4.3 0.0 5.2 0.0ZM5.2 -0.5C4.7 -0.5 4.4 -0.9 4.4 -1.5C4.4 -2.0 4.7 -2.5 5.2 -2.5C5.7 -2.5 5.9 -2.0 5.9 -1.5C5.9 -0.9 5.7 -0.5 5.2 -0.5ZM7.8 0.0C8.0 0.0 8.2 -0.1 8.2 -0.3C8.2 -0.6 8.0 -0.8 7.8 -0.8C7.5 -0.8 7.3 -0.6 7.3 -0.3C7.3 -0.1 7.5 0.0 7.8 0.0ZM9.7 -1.7C9.7 -2.2 10.0 -2.4 10.4 -2.4C10.8 -2.4 11.0 -2.2 11.0 -1.8V0.0H11.7V-1.9C11.7 -2.6 11.3 -3.1 10.7 -3.1C10.2 -3.1 9.9 -2.8 9.7 -2.4L9.7 -3.0H9.0V0.0H9.7ZM13.8 0.0C14.5 0.0 15.0 -0.2 15.1 -0.7L14.5 -0.8C14.4 -0.6 14.1 -0.4 13.8 -0.4C13.4 -0.4 13.0 -0.7 13.0 -1.3H15.2V-1.5C15.2 -2.6 14.5 -3.1 13.8 -3.1C12.9 -3.1 12.3 -2.4 12.3 -1.5C12.3 -0.5 12.9 0.0 13.8 0.0ZM13.0 -1.8C13.1 -2.2 13.3 -2.5 13.8 -2.5C14.2 -2.5 14.4 -2.2 14.5 -1.8ZM17.2 -3.0H16.6V-3.7H15.9V-3.0H15.4V-2.5H15.9V-0.8C15.9 -0.2 16.2 0.0 16.8 0.0C16.9 0.0 17.1 0.0 17.3 -0.0L17.2 -0.5C17.1 -0.5 17.0 -0.5 16.9 -0.5C16.7 -0.5 16.6 -0.6 16.6 -0.8V-2.5H17.2Z" stroke="none"/>
<path class="f-surface-3" d="M682.1,520.5 L681.8,518.7 L680.8,517.0 L679.4,515.8 L617.4,480.0 L616.0,479.6 L615.0,480.2 L614.7,481.6 L614.7,481.6 L615.0,483.3 L616.0,485.0 L617.4,486.2 L679.4,522.1 L680.8,522.4 L681.8,521.9 L682.1,520.5 Z" stroke="none" stroke-width="0.5" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-0 s-ink" d="M702.4,573.9 L701.6,569.0 L699.4,563.9 L696.1,559.5 L692.2,556.4 L422.4,400.5 L418.5,399.2 L415.2,399.8 L413.0,402.4 L412.2,406.4 L412.2,423.9 L413.0,428.8 L415.2,433.9 L418.5,438.3 L422.4,441.4 L692.2,597.3 L696.1,598.6 L699.4,598.0 L701.6,595.4 L702.4,591.4 Z" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-0 s-ink" d="M438.6,430.5 L437.4,425.7 L434.4,421.4 L430.6,419.3 L427.6,420.1 L426.4,423.5 L427.6,428.3 L430.6,432.6 L434.4,434.8 L437.4,434.0 Z" stroke-width="0.7" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-ink" transform="matrix(3.3 1.9 0.0 3.8 459.5 449.6) translate(0.0 0)" d="M0.3 0.0H1.0V-1.8C1.0 -2.2 1.3 -2.5 1.6 -2.5C1.9 -2.5 2.1 -2.3 2.1 -1.9V0.0H2.8V-1.9C2.8 -2.2 3.0 -2.5 3.4 -2.5C3.7 -2.5 3.9 -2.3 3.9 -1.9V0.0H4.6V-2.0C4.6 -2.7 4.2 -3.1 3.6 -3.1C3.2 -3.1 2.8 -2.8 2.7 -2.4C2.5 -2.8 2.3 -3.1 1.9 -3.1C1.5 -3.1 1.2 -2.9 1.0 -2.4L1.0 -3.0H0.3ZM5.3 1.0C5.4 1.1 5.6 1.1 5.8 1.1C6.4 1.1 6.7 0.8 6.9 0.3L8.2 -3.0H7.4L6.9 -1.3C6.8 -1.1 6.7 -0.8 6.6 -0.6C6.6 -0.8 6.5 -1.1 6.4 -1.3L5.9 -3.0H5.1L6.3 0.0L6.2 0.2C6.1 0.5 5.9 0.6 5.6 0.5L5.5 0.5ZM9.2 0.0C9.4 0.0 9.6 -0.1 9.6 -0.3C9.6 -0.6 9.4 -0.8 9.2 -0.8C8.9 -0.8 8.7 -0.6 8.7 -0.3C8.7 -0.1 8.9 0.0 9.2 0.0ZM11.3 0.0C11.8 0.0 12.1 -0.1 12.2 -0.4H12.2V0.0H12.9V-2.0C12.9 -2.8 12.2 -3.1 11.7 -3.1C11.1 -3.1 10.6 -2.8 10.4 -2.3L11.0 -2.1C11.1 -2.3 11.3 -2.5 11.7 -2.5C12.0 -2.5 12.2 -2.3 12.2 -2.0V-2.0C12.2 -1.8 12.0 -1.8 11.5 -1.7C10.9 -1.7 10.3 -1.5 10.3 -0.8C10.3 -0.2 10.7 0.0 11.3 0.0ZM11.5 -0.4C11.2 -0.4 11.0 -0.6 11.0 -0.8C11.0 -1.1 11.2 -1.2 11.5 -1.3C11.7 -1.3 12.1 -1.3 12.2 -1.4V-1.1C12.2 -0.7 11.9 -0.4 11.5 -0.4ZM13.7 1.1H14.4V-0.4H14.4C14.5 -0.2 14.8 0.0 15.3 0.0C16.0 0.0 16.5 -0.5 16.5 -1.5C16.5 -2.5 16.0 -3.1 15.3 -3.1C14.7 -3.1 14.5 -2.7 14.4 -2.5H14.4V-3.0H13.7ZM15.1 -0.5C14.6 -0.5 14.4 -0.9 14.4 -1.5C14.4 -2.1 14.6 -2.5 15.1 -2.5C15.6 -2.5 15.8 -2.0 15.8 -1.5C15.8 -0.9 15.6 -0.5 15.1 -0.5ZM17.2 1.1H17.9V-0.4H17.9C18.0 -0.2 18.3 0.0 18.8 0.0C19.5 0.0 20.0 -0.5 20.0 -1.5C20.0 -2.5 19.5 -3.1 18.8 -3.1C18.2 -3.1 18.0 -2.7 17.9 -2.5H17.9V-3.0H17.2ZM18.6 -0.5C18.1 -0.5 17.9 -0.9 17.9 -1.5C17.9 -2.1 18.1 -2.5 18.6 -2.5C19.1 -2.5 19.3 -2.0 19.3 -1.5C19.3 -0.9 19.1 -0.5 18.6 -0.5Z" stroke="none"/>
<path class="f-surface-3" d="M682.1,571.2 L681.8,569.4 L680.8,567.7 L679.4,566.5 L617.4,530.6 L616.0,530.3 L615.0,530.9 L614.7,532.2 L614.7,532.2 L615.0,534.0 L616.0,535.7 L617.4,536.9 L679.4,572.7 L680.8,573.1 L681.8,572.5 L682.1,571.2 Z" stroke="none" stroke-width="0.5" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-2 s-surface-2" d="M641.6,708.3 L560.7,755.0 L560.7,797.9 L641.6,751.1 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-1 s-surface-1" d="M560.7,755.0 L452.7,692.7 L452.7,735.5 L560.7,797.9 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M641.6,751.1 L560.7,797.9" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M560.7,797.9 L452.7,735.5" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M641.6,751.1 L641.6,708.3" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M560.7,797.9 L560.7,755.0" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M452.7,735.5 L452.7,692.7" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-0 s-ink" d="M533.7,646.0 L641.6,708.3 L560.7,755.0 L452.7,692.7 Z" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-accent s-accent" d="M477.0,728.1 L476.2,725.0 L474.2,722.1 L471.7,720.6 L469.7,721.2 L468.9,723.5 L469.7,726.7 L471.7,729.5 L474.2,731.0 L476.2,730.4 Z" stroke-width="0.7" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-0 s-ink" d="M493.9,737.9 L493.1,734.7 L491.1,731.8 L488.6,730.4 L486.6,730.9 L485.8,733.2 L486.6,736.4 L488.6,739.3 L491.1,740.7 L493.1,740.2 Z" stroke-width="0.7" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-surface-0 s-ink" d="M510.8,747.6 L510.0,744.4 L508.0,741.6 L505.5,740.1 L503.4,740.6 L502.7,742.9 L503.4,746.1 L505.5,749.0 L508.0,750.5 L510.0,749.9 Z" stroke-width="0.7" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-graphite" d="M513.4,758.9 L513.4,739.4" fill="none" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-graphite" d="M523.6,764.8 L523.6,745.3" fill="none" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-graphite" d="M533.7,770.6 L533.7,751.1" fill="none" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-graphite" d="M543.8,776.4 L543.8,757.0" fill="none" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-accent-tint s-accent" d="M567.4,723.9 L563.1,725.3 L558.2,725.3 L553.9,723.9 L506.7,696.6 L504.2,694.1 L504.2,691.3 L506.7,688.8 L526.9,677.1 L531.2,675.7 L536.2,675.7 L540.4,677.1 L587.7,704.4 L590.1,706.9 L590.1,709.7 L587.7,712.2 Z" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-accent" d="M493.2,711.4 L378.5,645.2" fill="none" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="f-accent s-accent" d="M358.3,633.5 L389.6,638.7 L367.4,651.6 Z" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
<path class="s-ink" d="M358.3,633.5 L358.3,633.5" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/></g>`

export function LiniqoDnsLookupDirectory(props: Omit<IllustrationProps, "art" | "svg" | "label"> & { label?: string }) {
  return <Illustration art={art} label="DNS lookup directory" {...props} />
}
