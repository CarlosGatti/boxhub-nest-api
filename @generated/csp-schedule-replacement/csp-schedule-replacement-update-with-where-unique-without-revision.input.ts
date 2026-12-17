import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleReplacementWhereUniqueInput } from './csp-schedule-replacement-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleReplacementUpdateWithoutRevisionInput } from './csp-schedule-replacement-update-without-revision.input';

@InputType()
export class CspScheduleReplacementUpdateWithWhereUniqueWithoutRevisionInput {

    @Field(() => CspScheduleReplacementWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleReplacementWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleReplacementWhereUniqueInput, 'id'>;

    @Field(() => CspScheduleReplacementUpdateWithoutRevisionInput, {nullable:false})
    @Type(() => CspScheduleReplacementUpdateWithoutRevisionInput)
    data!: CspScheduleReplacementUpdateWithoutRevisionInput;
}
