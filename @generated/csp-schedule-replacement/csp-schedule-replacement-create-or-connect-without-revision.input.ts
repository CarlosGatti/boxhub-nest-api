import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleReplacementWhereUniqueInput } from './csp-schedule-replacement-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleReplacementCreateWithoutRevisionInput } from './csp-schedule-replacement-create-without-revision.input';

@InputType()
export class CspScheduleReplacementCreateOrConnectWithoutRevisionInput {

    @Field(() => CspScheduleReplacementWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleReplacementWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleReplacementWhereUniqueInput, 'id'>;

    @Field(() => CspScheduleReplacementCreateWithoutRevisionInput, {nullable:false})
    @Type(() => CspScheduleReplacementCreateWithoutRevisionInput)
    create!: CspScheduleReplacementCreateWithoutRevisionInput;
}
