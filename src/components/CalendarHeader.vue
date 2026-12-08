<template>
<button @click="emit('month',1)">NextMonth</button>
<button @click="emit('month',-1)">PrevMonth</button>
<pre>年：{{ year }}月：{{ month + 1 }}</pre>
</template>

<script setup lang='ts'>
  defineProps(['year','month'])
  //使用emit必须自己先定义一下才能使用
  const emit = defineEmits<{month:[data:number]}>() //month的数据如果都是number那只需要写一个主就好
</script>

<style scoped>

</style>