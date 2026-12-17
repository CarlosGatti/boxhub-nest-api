import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRevisionCreateWithoutAuditEventsInput } from './csp-schedule-revision-create-without-audit-events.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionCreateOrConnectWithoutAuditEventsInput } from './csp-schedule-revision-create-or-connect-without-audit-events.input';
import { Prisma } from '@prisma/client';
import { CspScheduleRevisionWhereUniqueInput } from './csp-schedule-revision-where-unique.input';

@InputType()
export class CspScheduleRevisionCreateNestedOneWithoutAuditEventsInput {

    @Field(() => CspScheduleRevisionCreateWithoutAuditEventsInput, {nullable:true})
    @Type(() => CspScheduleRevisionCreateWithoutAuditEventsInput)
    create?: CspScheduleRevisionCreateWithoutAuditEventsInput;

    @Field(() => CspScheduleRevisionCreateOrConnectWithoutAuditEventsInput, {nullable:true})
    @Type(() => CspScheduleRevisionCreateOrConnectWithoutAuditEventsInput)
    connectOrCreate?: CspScheduleRevisionCreateOrConnectWithoutAuditEventsInput;

    @Field(() => CspScheduleRevisionWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleRevisionWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleRevisionWhereUniqueInput, 'id' | 'scheduleMonthId_version'>;
}
