<script lang="ts">
  import { BlessRadio, BlessRadioGroup } from "blessing-ui";
  let heroine = $state("megumi");
</script>

<div class="row" style="align-items: flex-start">
  <BlessRadioGroup bind:value={heroine} label="Main heroine">
    <BlessRadio value="megumi" description="the flat one">加藤恵</BlessRadio><BlessRadio
      value="eriri"
    >
      英梨々
    </BlessRadio><BlessRadio value="utaha">詩羽</BlessRadio><BlessRadio value="michiru" disabled>
      美智留
    </BlessRadio>
  </BlessRadioGroup>
  <BlessRadioGroup bind:value={heroine} label="Main heroine (short)" orientation="horizontal">
    <BlessRadio value="megumi">恵</BlessRadio><BlessRadio value="eriri">
      英梨々
    </BlessRadio><BlessRadio value="utaha">詩羽</BlessRadio>
  </BlessRadioGroup>
</div>
