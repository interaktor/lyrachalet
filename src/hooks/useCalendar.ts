import { ref, computed } from 'vue'

export default function () {
    //定义总日期 和 年月 （这个年和月只是代表日历翻到哪一页，不是真正的年月，now才是唯一不会变的，直接调用now里面的年月才是真的年月）
    const now = new Date()
    const year = ref(now.getFullYear())
    const month = ref(now.getMonth())




    //第一个computed：一维日期数据：日期 和 空占位
    const dayArr = computed(() => {
        //定义空数据
        const list = []

        //算出当月第一天是周几？
        const firstDate = new Date(year.value, month.value, 1)
        const firstWeek = firstDate.getDay() //0是周日，1是周一......

        //当月总天数
        //lastDate：是获取下个月的第0天，但并没有，也就是上个月的最后一天(29,30)，但是它这里面不仅仅只有天数，还有年月等各种信息
        const lastDate = new Date(year.value, month.value + 1, 0)
        //所以需要用getDate来获取这个「小完整信息」里面的Day这个数字
        //这个数字就是总天数
        const totalDay = lastDate.getDate()

        //补前面空格子
        for (let i = 0; i < firstWeek; i++) {
            list.push('')
        }
        //填充日期
        for (let d = 1; d <= totalDay; d++) {
            list.push(d)
        }
        return list
    })


    //第二个computed：把一维数据切割成7天一组（给table的tr用）
    const weekList = computed(() => {
        const arr = dayArr.value
        const res = []
        for (let i = 0; i < arr.length; i += 7) {
            //slice(起始索引，结束索引) 截取数组的一部分，返回一个新数组
            res.push(arr.slice(i, i + 7))
        }
        return res
    })

    //切换月和年的工具
    function nextMonth(num: number) {
        month.value = month.value + num
        if (month.value >= 12) {
            year.value += 1
            month.value = 0
        } else if (month.value < 0) {
            year.value -= 1
            month.value = 11
        }
    }

    //显示当天判断
    function displayNow(day: number | string, year: number, month: number) {
        return day === now.getDate() && year === now.getFullYear() && month === now.getMonth()
    }


    //定义空响应式对象
    let selectDay: any = ref(null)
    let selectYear: any = ref(null)
    let selectMonth: any = ref(null)
    //鼠标点击显示高亮
    function mouseClick(day: number | string, year: number, month: number) {
        //先判断是不是数字
        if (typeof day === 'number') {
            selectDay.value = day
            // console.log(selectDay)
            selectYear.value = year
            selectMonth.value = month
        }


    }



    return { weekList, nextMonth, year, month, now, displayNow, mouseClick, selectDay, selectYear, selectMonth }
}