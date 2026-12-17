import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRevisionCreateWithoutReplacementsInput } from './csp-schedule-revision-create-without-replacements.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionCreateOrConnectWithoutReplacementsInput } from './csp-schedule-revision-create-or-connect-without-replacements.input';
import { Prisma } from '@prisma/client';
import { CspScheduleRevisionWhereUniqueInput } from './csp-schedule-revision-where-unique.input';

@InputType()
export class CspScheduleRevisionCreateNestedOneWithoutReplacementsInput {

    @Field(() => CspScheduleRevisionCreateWithoutReplacementsInput, {nullable:true})
    @Type(() => CspScheduleRevisionCreateWithoutReplacementsInput)
    create?: CspScheduleRevisionCreateWithoutReplacementsInput;

    @Field(() => CspScheduleRevisionCreateOrConnectWithoutReplacementsInput, {nullable:true})
    @Type(() => CspScheduleRevisionCreateOrConnectWithoutReplacementsInput)
    connectOrCreate?: CspScheduleRevisionCreateOrConnectWithoutReplacementsInput;

    @Field(() => CspScheduleRevisionWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleRevisionWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleRevisionWhereUniqueInput, 'id' | 'scheduleMonthId_version'>;
}
