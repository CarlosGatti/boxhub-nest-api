import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleReplacementWhereUniqueInput } from './csp-schedule-replacement-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleReplacementUpdateWithoutRevisionInput } from './csp-schedule-replacement-update-without-revision.input';
import { CspScheduleReplacementCreateWithoutRevisionInput } from './csp-schedule-replacement-create-without-revision.input';

@InputType()
export class CspScheduleReplacementUpsertWithWhereUniqueWithoutRevisionInput {

    @Field(() => CspScheduleReplacementWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleReplacementWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleReplacementWhereUniqueInput, 'id'>;

    @Field(() => CspScheduleReplacementUpdateWithoutRevisionInput, {nullable:false})
    @Type(() => CspScheduleReplacementUpdateWithoutRevisionInput)
    update!: CspScheduleReplacementUpdateWithoutRevisionInput;

    @Field(() => CspScheduleReplacementCreateWithoutRevisionInput, {nullable:false})
    @Type(() => CspScheduleReplacementCreateWithoutRevisionInput)
    create!: CspScheduleReplacementCreateWithoutRevisionInput;
}
