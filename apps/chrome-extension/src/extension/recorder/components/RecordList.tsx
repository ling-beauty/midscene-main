import {
  DeleteOutlined,
  DownloadOutlined,
  EditOutlined,
  FileSearchOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import { Alert, Button, Empty, List, Popconfirm, Tooltip } from 'antd';
import type React from 'react';
import type { RecordingSession } from '../../../store';
import './RecordList.less';
import { EnvConfigReminder, useEnvConfig } from '@midscene/visualizer';

interface RecordListProps {
  sessions: RecordingSession[];
  currentSessionId: string | null;
  onEditSession: (session: RecordingSession) => void;
  onDeleteSession: (sessionId: string) => void;
  onExportSession: (session: RecordingSession) => void;
  /** 导出含 DOM 信息、不含截图的 JSON */
  onExportSessionDom: (session: RecordingSession) => void;
  onExportAllEvents: () => void;
  onExportAllDomEvents: () => void;
  onViewDetail: (session: RecordingSession) => void;
  isExtensionMode: boolean;
  handleCreateNewSession: () => void;
}

export const RecordList: React.FC<RecordListProps> = ({
  sessions,
  currentSessionId,
  onEditSession,
  onDeleteSession,
  onExportSession,
  onExportSessionDom,
  onExportAllEvents,
  onExportAllDomEvents,
  onViewDetail,
  isExtensionMode,
  handleCreateNewSession,
}) => {
  const { config } = useEnvConfig();

  const runButtonEnabled = Object.keys(config || {}).length >= 1;
  const hasEventsToExport = sessions.some(
    (session) => session.events.length > 0,
  );

  return (
    <div className="record-list-view relative">
      {/* Environment setup reminder */}
      <EnvConfigReminder />

      {/* Export All Events Button */}
      {hasEventsToExport && (
        <div className="h-[30px] font-bold text-[14px] p-[5px] flex items-center justify-end gap-3">
          <span className="flex-1">导出全部</span>
          <Tooltip title="含截图等完整事件（ZIP）">
            <DownloadOutlined
              onClick={onExportAllEvents}
              className="cursor-pointer"
            />
          </Tooltip>
          <Tooltip title="仅 DOM 相关字段（无截图，JSON）">
            <FileSearchOutlined
              onClick={onExportAllDomEvents}
              className="cursor-pointer"
            />
          </Tooltip>
        </div>
      )}

      {!isExtensionMode && (
        <Alert
          message="功能受限"
          description="录制功能需要在 Chrome 扩展环境中使用，此处仅支持会话管理与事件查看。"
          type="info"
          showIcon
          className="mb-4"
        />
      )}

      {sessions.length === 0 ? (
        <Empty
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description="开始你的第一次录制"
        />
      ) : (
        <List
          className="session-list"
          grid={{ gutter: 16, column: 1 }}
          dataSource={[...sessions].sort((a, b) => b.updatedAt - a.updatedAt)}
          renderItem={(session) => (
            <List.Item className="session-item">
              <div
                className={`w-full bg-[#F4F6F9] rounded-lg cursor-pointer transition-all duration-200 overflow-hidden hover:shadow-md ${
                  session.id === currentSessionId
                    ? 'border-2 border-[#F4F6F9] bg-blue-50'
                    : ''
                }`}
                onClick={() => onViewDetail(session)}
              >
                {/* Main content area */}
                <div className="bg-white border border-[#F2F4F7] rounded-[8px] p-3 flex flex-col gap-2">
                  <div className="font-medium text-sm leading-[1.21] text-black w-full">
                    {session.name}
                  </div>
                  {session.description && (
                    <div className="font-normal text-xs leading-[1.67] text-[#595959] max-h-10 overflow-hidden line-clamp-2">
                      {session.description}
                    </div>
                  )}
                  <div className="font-normal text-xs leading-[1.67] text-[#595959]">
                    {session.url &&
                      `链接：${session.url.slice(0, 50)}${session.url.length > 50 ? '...' : ''}`}
                  </div>
                  <div className="font-normal text-xs leading-[1.67] text-[#595959]">
                    {new Date(session.createdAt).toLocaleString()}
                  </div>
                </div>

                {/* Action bar */}
                <div className="h-10 bg-[#F2F4F7] rounded-b-lg flex items-center justify-between px-3">
                  <div className="flex items-center justify-center flex-1">
                    <Button
                      type="text"
                      icon={<EditOutlined />}
                      size="small"
                      className="!w-4 !h-4 !p-0 !border-0 !bg-transparent !text-[#595959] hover:!text-blue-500 hover:!bg-transparent focus:!bg-transparent !shadow-none"
                      onClick={(e) => {
                        e.stopPropagation();
                        onEditSession(session);
                      }}
                    />
                  </div>
                  <div className="w-px h-5 bg-[rgba(0, 0, 0, 0.04)]" />
                  <div className="flex items-center justify-center flex-1 gap-0.5">
                    <Tooltip title="导出完整事件（含截图）">
                      <Button
                        type="text"
                        icon={<DownloadOutlined />}
                        size="small"
                        className="!w-4 !h-4 !p-0 !border-0 !bg-transparent !text-[#595959] hover:!text-blue-500 hover:!bg-transparent focus:!bg-transparent !shadow-none disabled:!text-gray-300"
                        onClick={(e) => {
                          e.stopPropagation();
                          onExportSession(session);
                        }}
                        disabled={session.events.length === 0}
                      />
                    </Tooltip>
                    <Tooltip title="导出 DOM 数据（无截图）">
                      <Button
                        type="text"
                        icon={<FileSearchOutlined />}
                        size="small"
                        className="!w-4 !h-4 !p-0 !border-0 !bg-transparent !text-[#595959] hover:!text-blue-500 hover:!bg-transparent focus:!bg-transparent !shadow-none disabled:!text-gray-300"
                        onClick={(e) => {
                          e.stopPropagation();
                          onExportSessionDom(session);
                        }}
                        disabled={session.events.length === 0}
                      />
                    </Tooltip>
                  </div>
                  <div className="w-px h-5 bg-[rgba(0, 0, 0, 0.04)]" />
                  <div className="flex items-center justify-center flex-1">
                    <Popconfirm
                      title="删除会话"
                      description="确定要删除该会话吗？"
                      onConfirm={(e) => {
                        e?.stopPropagation();
                        onDeleteSession(session.id);
                      }}
                      onCancel={(e) => e?.stopPropagation()}
                    >
                      <Button
                        type="text"
                        danger
                        icon={<DeleteOutlined />}
                        size="small"
                        className="!w-4 !h-4 !p-0 !border-0 !bg-transparent !text-[#595959] hover:!text-red-500 hover:!bg-transparent focus:!bg-transparent !shadow-none"
                        onClick={(e) => e.stopPropagation()}
                      />
                    </Popconfirm>
                  </div>
                </div>
              </div>
            </List.Item>
          )}
        />
      )}

      <Button
        type="primary"
        className="!fixed bottom-4 left-1/2 transform -translate-x-1/2 z-[1000] !h-[40px] !py-[12px] !px-[16px] !rounded-[48px]"
        disabled={!runButtonEnabled}
        // className="!fixed bottom-4 left-1/2 transform -translate-x-1/2 z-[1000] flex items-center justify-center gap-[10px] text-[14px] text-white w-[172px] h-[40px] rounded-[48px] border py-[12px] px-[16px]"
        icon={<PlusOutlined className="stroke-[2]" />}
        onClick={handleCreateNewSession}
      >
        新建录制
      </Button>
    </div>
  );
};
