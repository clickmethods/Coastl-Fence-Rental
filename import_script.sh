#!/bin/bash
set -e

# Extract to temp
echo "Extracting zip..."
rm -rf temp_import
mkdir -p temp_import
unzip -q "public/Coastal-Fence-Rental.zip" -d temp_import

# Cleanup extracted .git to avoiding messing up current repo
echo "Removing extracted .git..."
rm -rf temp_import/Coastal-Fence-Rental/.git

# Remove the broken submodule dir
echo "Removing broken submodule..."
rm -rf public/Coastal-Fence-Rental

# Move files to root
echo "Moving files..."
# cope with dot files and normal files
cp -R temp_import/Coastal-Fence-Rental/. .

# Cleanup
echo "Cleaning up temp files..."
rm -rf temp_import
rm "public/Coastal-Fence-Rental.zip"

echo "Done."
