import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRevisionCreateWithoutAuditEventsInput } from './csp-schedule-revision-create-without-audit-events.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionCreateOrConnectWithoutAuditEventsInput } from './csp-schedule-revision-create-or-connect-without-audit-events.input';
import { CspScheduleRevisionUpsertWithoutAuditEventsInput } from './csp-schedule-revision-upsert-without-audit-events.input';
import { CspScheduleRevisionWhereInput } from './csp-schedule-revision-where.input';
import { Prisma } from '@prisma/client';
import { CspScheduleRevisionWhereUniqueInput } from './csp-schedule-revision-where-unique.input';
import { CspScheduleRevisionUpdateToOneWithWhereWithoutAuditEventsInput } from './csp-schedule-revision-update-to-one-with-where-without-audit-events.input';

@InputType()
export class CspScheduleRevisionUpdateOneWithoutAuditEventsNestedInput {

    @Field(() => CspScheduleRevisionCreateWithoutAuditEventsInput, {nullable:true})
    @Type(() => CspScheduleRevisionCreateWithoutAuditEventsInput)
    create?: CspScheduleRevisionCreateWithoutAuditEventsInput;

    @Field(() => CspScheduleRevisionCreateOrConnectWithoutAuditEventsInput, {nullable:true})
    @Type(() => CspScheduleRevisionCreateOrConnectWithoutAuditEventsInput)
    connectOrCreate?: CspScheduleRevisionCreateOrConnectWithoutAuditEventsInput;

    @Field(() => CspScheduleRevisionUpsertWithoutAuditEventsInput, {nullable:true})
    @Type(() => CspScheduleRevisionUpsertWithoutAuditEventsInput)
    upsert?: CspScheduleRevisionUpsertWithoutAuditEventsInput;

    @Field(() => CspScheduleRevisionWhereInput, {nullable:true})
    @Type(() => CspScheduleRevisionWhereInput)
    disconnect?: CspScheduleRevisionWhereInput;

    @Field(() => CspScheduleRevisionWhereInput, {nullable:true})
    @Type(() => CspScheduleRevisionWhereInput)
    delete?: CspScheduleRevisionWhereInput;

    @Field(() => CspScheduleRevisionWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleRevisionWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleRevisionWhereUniqueInput, 'id' | 'scheduleMonthId_version'>;

    @Field(() => CspScheduleRevisionUpdateToOneWithWhereWithoutAuditEventsInput, {nullable:true})
    @Type(() => CspScheduleRevisionUpdateToOneWithWhereWithoutAuditEventsInput)
    update?: CspScheduleRevisionUpdateToOneWithWhereWithoutAuditEventsInput;
}
