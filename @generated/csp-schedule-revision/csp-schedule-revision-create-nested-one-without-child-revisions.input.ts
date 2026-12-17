import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRevisionCreateWithoutChildRevisionsInput } from './csp-schedule-revision-create-without-child-revisions.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionCreateOrConnectWithoutChildRevisionsInput } from './csp-schedule-revision-create-or-connect-without-child-revisions.input';
import { Prisma } from '@prisma/client';
import { CspScheduleRevisionWhereUniqueInput } from './csp-schedule-revision-where-unique.input';

@InputType()
export class CspScheduleRevisionCreateNestedOneWithoutChildRevisionsInput {

    @Field(() => CspScheduleRevisionCreateWithoutChildRevisionsInput, {nullable:true})
    @Type(() => CspScheduleRevisionCreateWithoutChildRevisionsInput)
    create?: CspScheduleRevisionCreateWithoutChildRevisionsInput;

    @Field(() => CspScheduleRevisionCreateOrConnectWithoutChildRevisionsInput, {nullable:true})
    @Type(() => CspScheduleRevisionCreateOrConnectWithoutChildRevisionsInput)
    connectOrCreate?: CspScheduleRevisionCreateOrConnectWithoutChildRevisionsInput;

    @Field(() => CspScheduleRevisionWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleRevisionWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleRevisionWhereUniqueInput, 'id' | 'scheduleMonthId_version'>;
}
