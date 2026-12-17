import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleRevisionWhereUniqueInput } from './csp-schedule-revision-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionCreateWithoutParentRevisionInput } from './csp-schedule-revision-create-without-parent-revision.input';

@InputType()
export class CspScheduleRevisionCreateOrConnectWithoutParentRevisionInput {

    @Field(() => CspScheduleRevisionWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleRevisionWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleRevisionWhereUniqueInput, 'id' | 'scheduleMonthId_version'>;

    @Field(() => CspScheduleRevisionCreateWithoutParentRevisionInput, {nullable:false})
    @Type(() => CspScheduleRevisionCreateWithoutParentRevisionInput)
    create!: CspScheduleRevisionCreateWithoutParentRevisionInput;
}
