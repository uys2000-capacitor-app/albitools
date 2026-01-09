<template>
  <dialog :id="id" ref="modal" class="modal">
    <div class="modal-box">
      <slot />
      <form method="dialog" @submit="value = false">
        <button class="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
      </form>
    </div>
    <form method="dialog" class="modal-backdrop" @submit="value = false">
      <button>close</button>
    </form>
  </dialog>
</template>
<script lang="ts">
export default {
  emits: ["open", "close", "update:modelValue"],
  props: {
    id: {
      type: String,
      default: "modal"
    },
    modelValue: {
      type: Boolean
    }
  },
  methods: {
    open() {
      const modal = this.$refs.modal as HTMLDialogElement
      if (modal) modal.showModal()
      this.$emit("open")
    },
    close() {
      const modal = this.$refs.modal as HTMLDialogElement
      if (modal) modal.close()
      this.$emit("close")
    },
  },
  computed: {
    value: {
      set(value: boolean) {
        this.$emit("update:modelValue", value)
      },
      get() {
        return this.modelValue
      }
    }
  },
  watch: {
    value() {
      if (this.value) this.open()
      else this.close()
    }
  }
}
</script>
