import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspSchedulePostUpdateInput } from './csp-schedule-post-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { CspSchedulePostWhereUniqueInput } from './csp-schedule-post-where-unique.input';

@ArgsType()
export class UpdateOneCspSchedulePostArgs {

    @Field(() => CspSchedulePostUpdateInput, {nullable:false})
    @Type(() => CspSchedulePostUpdateInput)
    data!: CspSchedulePostUpdateInput;

    @Field(() => CspSchedulePostWhereUniqueInput, {nullable:false})
    @Type(() => CspSchedulePostWhereUniqueInput)
    where!: Prisma.AtLeast<CspSchedulePostWhereUniqueInput, 'id' | 'unitId_code'>;
}
