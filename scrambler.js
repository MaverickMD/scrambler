class WordBank{
  dictionary = {}

  addCategory(categoryName){
    let newName = this.dictionary[categoryName]
    const dictionaryKeys = Object.keys(this.dictionary)
    if (newName) {
      return {
        success: false,
        message: `${categoryName} already exists.`
      }
    } else {
      newName = [];
      this.dictionary[categoryName] = newName
      return {
        success: true,
        message: `'${newName}' has been added to category: ${categoryName}`
      }
    }
  }
}

