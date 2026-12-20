-- Keep proposed wording marked in Quarto sources. Hide only the delimiters on stage.
function Str(word)
  if word.text == "{++" or word.text == "++}" then
    return {}
  end
end
