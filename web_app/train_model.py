import pandas as pd
import json
import joblib
from sklearn.pipeline import Pipeline
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder
from sklearn.ensemble import RandomForestClassifier

def train_and_save():
    csv_path = 'University Academic Clearances & Pending Courses/global_student_academic_status.csv'
    df = pd.read_csv(csv_path)

    drop_cols = ['Sr No.', 'Student Name', 'Registration No.', 'Pending Courses Name']
    df_clean = df.drop(columns=drop_cols)

    X = df_clean.drop('Pending Type', axis=1)
    y = df_clean['Pending Type']

    cat_cols = ['Department', 'University', 'Degree Level', 'Country', 'City', 'Semester', 'Section']
    num_cols = ['No. of Pending Courses']

    preprocessor = ColumnTransformer(
        transformers=[
            ('cat', OneHotEncoder(handle_unknown='ignore', sparse_output=False), cat_cols),
            ('num', 'passthrough', num_cols)
        ]
    )

    pipeline = Pipeline([
        ('prep', preprocessor),
        ('clf', RandomForestClassifier(n_estimators=100, class_weight='balanced', random_state=42))
    ])

    pipeline.fit(X, y)
    joblib.dump(pipeline, 'web_app/model_pipeline.joblib', compress=3)

    country_cities = {
        k: sorted(v['City'].dropna().unique().tolist())
        for k, v in sorted(df.groupby('Country'))
    }
    university_country = {
        k: v['Country'].dropna().mode().iloc[0]
        for k, v in sorted(df.groupby('University'))
    }

    options = {
        'departments': sorted(df['Department'].dropna().unique().tolist()),
        'universities': sorted(df['University'].dropna().unique().tolist()),
        'degree_levels': ['BS', 'MS', 'Master', 'Mphil', 'PhD'],
        'countries': sorted(df['Country'].dropna().unique().tolist()),
        'cities': sorted(df['City'].dropna().unique().tolist()),
        'country_cities': country_cities,
        'university_country': university_country,
        'semesters': ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th'],
        'sections': ['A', 'B', 'C', 'D'],
        'classes': pipeline.classes_.tolist()
    }

    total_students = len(df)
    status_counts = df['Pending Type'].value_counts().to_dict()
    dept_counts = df.groupby(['Department', 'Pending Type']).size().unstack(fill_value=0).to_dict(orient='index')
    pending_courses_dist = df.groupby(['No. of Pending Courses', 'Pending Type']).size().unstack(fill_value=0).to_dict(orient='index')

    meta = {
        'options': options,
        'stats': {
            'total_students': total_students,
            'clear_rate': round((df['Pending Type'] == 'All Clear').mean() * 100, 2),
            'status_counts': status_counts,
            'dept_counts': dept_counts,
            'pending_courses_dist': {str(k): v for k, v in pending_courses_dist.items()}
        }
    }

    with open('web_app/meta.json', 'w', encoding='utf-8') as f:
        json.dump(meta, f, indent=2)
    print("Model & Meta generated successfully!")

if __name__ == '__main__':
    train_and_save()

