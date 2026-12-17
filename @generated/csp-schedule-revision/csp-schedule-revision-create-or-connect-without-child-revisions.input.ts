import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleRevisionWhereUniqueInput } from './csp-schedule-revision-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionCreateWithoutChildRevisionsInput } from './csp-schedule-revision-create-without-child-revisions.input';

@InputType()
export class CspScheduleRevisionCreateOrConnectWithoutChildRevisionsInput {

    @Field(() => CspScheduleRevisionWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleRevisionWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleRevisionWhereUniqueInput, 'id' | 'scheduleMonthId_version'>;

    @Field(() => CspScheduleRevisionCreateWithoutChildRevisionsInput, {nullable:false})
    @Type(() => CspScheduleRevisionCreateWithoutChildRevisionsInput)
    create!: CspScheduleRevisionCreateWithoutChildRevisionsInput;
}
