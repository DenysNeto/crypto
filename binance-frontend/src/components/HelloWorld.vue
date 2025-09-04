<template>
  <div>
    <h2>Open Binance Futures Positions</h2>
    <table border="1">
      <thead>
      <tr>
        <th>Symbol</th>
        <th>Position Side</th>
        <th>Amount</th>
        <th>Unrealized PnL</th>
      </tr>
      </thead>
      <tbody>
      <tr v-for="pos in positions" :key="pos.symbol + pos.positionSide">
        <td>{{ pos.symbol }}</td>
        <td>{{ pos.positionSide }}</td>
        <td>{{ pos.positionAmt }}</td>
        <td>{{ pos.unrealizedProfit }}</td>
      </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import axios from "axios";

interface Position {
  symbol: string;
  positionSide: string;
  positionAmt: string;
  unrealizedProfit: string;
}

const positions = ref<Position[]>([]);

onMounted(async () => {
  try {
    const { data } = await axios.get("http://localhost:3000/positions");
    positions.value = data.map((p: any) => ({
      ...p,
      positionSide: parseFloat(p.positionAmt) > 0 ? "LONG" : "SHORT"
    }));
  } catch (err) {
    console.error(err);
  }
});
</script>
