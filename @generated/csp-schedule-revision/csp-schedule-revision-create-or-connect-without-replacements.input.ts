import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleRevisionWhereUniqueInput } from './csp-schedule-revision-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionCreateWithoutReplacementsInput } from './csp-schedule-revision-create-without-replacements.input';

@InputType()
export class CspScheduleRevisionCreateOrConnectWithoutReplacementsInput {

    @Field(() => CspScheduleRevisionWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleRevisionWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleRevisionWhereUniqueInput, 'id' | 'scheduleMonthId_version'>;

    @Field(() => CspScheduleRevisionCreateWithoutReplacementsInput, {nullable:false})
    @Type(() => CspScheduleRevisionCreateWithoutReplacementsInput)
    create!: CspScheduleRevisionCreateWithoutReplacementsInput;
}
