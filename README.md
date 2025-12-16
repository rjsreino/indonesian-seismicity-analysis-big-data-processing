## ⚠️ Important: Missing Model File

The Machine Learning model file (`backend/quake_model.pkl`) is **not included** in this repository because it exceeds GitHub's file size limit (approx. 286MB).

**You must generate this file locally before running the application.**

### How to Generate the Model:
1.  Navigate to the project root directory.
2.  Run the training script (ensure your python environment has `pandas` and `scikit-learn` installed):
    ```bash
    python model/train.py
    ```
    *(Note: Replace `model/train.py` with the actual name of your training script if it is different).*

3.  Verify that the file `backend/quake_model.pkl` has been created.
4.  You can now start the backend server via Docker or locally.
