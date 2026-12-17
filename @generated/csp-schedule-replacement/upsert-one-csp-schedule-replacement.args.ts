import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleReplacementWhereUniqueInput } from './csp-schedule-replacement-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleReplacementCreateInput } from './csp-schedule-replacement-create.input';
import { CspScheduleReplacementUpdateInput } from './csp-schedule-replacement-update.input';

@ArgsType()
export class UpsertOneCspScheduleReplacementArgs {

    @Field(() => CspScheduleReplacementWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleReplacementWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleReplacementWhereUniqueInput, 'id'>;

    @Field(() => CspScheduleReplacementCreateInput, {nullable:false})
    @Type(() => CspScheduleReplacementCreateInput)
    create!: CspScheduleReplacementCreateInput;

    @Field(() => CspScheduleReplacementUpdateInput, {nullable:false})
    @Type(() => CspScheduleReplacementUpdateInput)
    update!: CspScheduleReplacementUpdateInput;
}
