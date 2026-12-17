import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRevisionCreateWithoutChildRevisionsInput } from './csp-schedule-revision-create-without-child-revisions.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionCreateOrConnectWithoutChildRevisionsInput } from './csp-schedule-revision-create-or-connect-without-child-revisions.input';
import { CspScheduleRevisionUpsertWithoutChildRevisionsInput } from './csp-schedule-revision-upsert-without-child-revisions.input';
import { CspScheduleRevisionWhereInput } from './csp-schedule-revision-where.input';
import { Prisma } from '@prisma/client';
import { CspScheduleRevisionWhereUniqueInput } from './csp-schedule-revision-where-unique.input';
import { CspScheduleRevisionUpdateToOneWithWhereWithoutChildRevisionsInput } from './csp-schedule-revision-update-to-one-with-where-without-child-revisions.input';

@InputType()
export class CspScheduleRevisionUpdateOneWithoutChildRevisionsNestedInput {

    @Field(() => CspScheduleRevisionCreateWithoutChildRevisionsInput, {nullable:true})
    @Type(() => CspScheduleRevisionCreateWithoutChildRevisionsInput)
    create?: CspScheduleRevisionCreateWithoutChildRevisionsInput;

    @Field(() => CspScheduleRevisionCreateOrConnectWithoutChildRevisionsInput, {nullable:true})
    @Type(() => CspScheduleRevisionCreateOrConnectWithoutChildRevisionsInput)
    connectOrCreate?: CspScheduleRevisionCreateOrConnectWithoutChildRevisionsInput;

    @Field(() => CspScheduleRevisionUpsertWithoutChildRevisionsInput, {nullable:true})
    @Type(() => CspScheduleRevisionUpsertWithoutChildRevisionsInput)
    upsert?: CspScheduleRevisionUpsertWithoutChildRevisionsInput;

    @Field(() => CspScheduleRevisionWhereInput, {nullable:true})
    @Type(() => CspScheduleRevisionWhereInput)
    disconnect?: CspScheduleRevisionWhereInput;

    @Field(() => CspScheduleRevisionWhereInput, {nullable:true})
    @Type(() => CspScheduleRevisionWhereInput)
    delete?: CspScheduleRevisionWhereInput;

    @Field(() => CspScheduleRevisionWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleRevisionWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleRevisionWhereUniqueInput, 'id' | 'scheduleMonthId_version'>;

    @Field(() => CspScheduleRevisionUpdateToOneWithWhereWithoutChildRevisionsInput, {nullable:true})
    @Type(() => CspScheduleRevisionUpdateToOneWithWhereWithoutChildRevisionsInput)
    update?: CspScheduleRevisionUpdateToOneWithWhereWithoutChildRevisionsInput;
}
