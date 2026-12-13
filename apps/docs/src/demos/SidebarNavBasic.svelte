<script lang="ts">
import { BlessSidebarNav } from "blessing-ui";
import { navItems } from "./_nav";
let active = $state("#news");
</script>

<div style="max-width: 220px"><BlessSidebarNav items={navItems} active={active} onselect={
        (i, e) => {
          if (!i.external) {
            e.preventDefault();
            active = i.href;
          }
        }
      } /></div>
