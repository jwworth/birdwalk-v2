class AddSeasonToChallenges < ActiveRecord::Migration[8.1]
  def change
    add_column :challenges, :season, :string
  end
end
