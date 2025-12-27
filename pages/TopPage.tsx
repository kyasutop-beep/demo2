import React from 'react';
import { PageView } from '../types';
import { ArrowRight, Heart, Users, BookOpen } from 'lucide-react';

interface TopPageProps {
  onNavigate: (page: PageView) => void;
}

export const TopPage: React.FC<TopPageProps> = ({ onNavigate }) => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <div className="relative bg-brand-50 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="relative z-10 pb-8 bg-brand-50 sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
            <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
              <div className="sm:text-center lg:text-left">
                <h1 className="text-4xl tracking-tight font-extrabold text-brand-900 sm:text-5xl md:text-6xl">
                  <span className="block xl:inline">あなたの笑顔が、</span>
                  <span className="block text-brand-600 xl:inline">患者様の安心に変わる。</span>
                </h1>
                <p className="mt-3 text-base text-slate-600 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                  グリーンリーフ薬局は、地域に根ざした「かかりつけ薬局」です。
                  最新の設備と温かいチームワークで、薬剤師としての成長を全力でサポートします。
                  私たちと一緒に、地域医療の未来を創りませんか？
                </p>
                <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                  <div className="rounded-md shadow">
                    <button
                      onClick={() => onNavigate(PageView.ENTRY)}
                      className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-brand-600 hover:bg-brand-700 md:py-4 md:text-lg md:px-10"
                    >
                      今すぐ応募する
                    </button>
                  </div>
                  <div className="mt-3 sm:mt-0 sm:ml-3">
                    <button
                      onClick={() => onNavigate(PageView.INTERVIEWS)}
                      className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-brand-700 bg-brand-100 hover:bg-brand-200 md:py-4 md:text-lg md:px-10"
                    >
                      働く人を知る
                    </button>
                  </div>
                </div>
              </div>
            </main>
          </div>
        </div>
        <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
          <img
            className="h-56 w-full object-cover sm:h-72 md:h-96 lg:w-full lg:h-full opacity-90"
            src="https://picsum.photos/seed/pharmacyhero1/1600/1200"
            alt="笑顔で働く薬剤師"
          />
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-base text-brand-600 font-semibold tracking-wide uppercase">Our Values</h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              グリーンリーフ薬局の3つの約束
            </p>
          </div>

          <div className="mt-12">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {/* Feature 1 */}
              <div className="pt-6">
                <div className="flow-root bg-slate-50 rounded-lg px-6 pb-8 h-full hover:shadow-lg transition-shadow">
                  <div className="-mt-6">
                    <div className="inline-flex items-center justify-center p-3 bg-brand-500 rounded-md shadow-lg">
                      <Heart className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="mt-8 text-lg font-medium text-slate-900 tracking-tight">働きやすい環境</h3>
                    <p className="mt-5 text-base text-slate-500">
                      残業時間は月平均5時間以内。産休・育休の取得率は100%です。プライベートも大切にできる環境です。
                    </p>
                  </div>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="pt-6">
                <div className="flow-root bg-slate-50 rounded-lg px-6 pb-8 h-full hover:shadow-lg transition-shadow">
                  <div className="-mt-6">
                    <div className="inline-flex items-center justify-center p-3 bg-brand-500 rounded-md shadow-lg">
                      <BookOpen className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="mt-8 text-lg font-medium text-slate-900 tracking-tight">充実の研修制度</h3>
                    <p className="mt-5 text-base text-slate-500">
                      認定薬剤師の取得支援や、独自のeラーニングシステムを完備。未経験からでも着実にスキルアップできます。
                    </p>
                    <button 
                       onClick={() => onNavigate(PageView.TRAINING)}
                       className="mt-4 flex items-center text-brand-600 hover:text-brand-800 font-medium"
                    >
                      詳しく見る <ArrowRight className="ml-1 w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="pt-6">
                <div className="flow-root bg-slate-50 rounded-lg px-6 pb-8 h-full hover:shadow-lg transition-shadow">
                  <div className="-mt-6">
                    <div className="inline-flex items-center justify-center p-3 bg-brand-500 rounded-md shadow-lg">
                      <Users className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="mt-8 text-lg font-medium text-slate-900 tracking-tight">チームワーク</h3>
                    <p className="mt-5 text-base text-slate-500">
                      「一人で悩まない」が合言葉。店舗間の交流も盛んで、困ったときはすぐに相談できる温かい職場です。
                    </p>
                    <button 
                       onClick={() => onNavigate(PageView.INTERVIEWS)}
                       className="mt-4 flex items-center text-brand-600 hover:text-brand-800 font-medium"
                    >
                      スタッフの声 <ArrowRight className="ml-1 w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};