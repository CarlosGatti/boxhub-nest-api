import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleRotationUpdateInput } from './csp-schedule-rotation-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { CspScheduleRotationWhereUniqueInput } from './csp-schedule-rotation-where-unique.input';

@ArgsType()
export class UpdateOneCspScheduleRotationArgs {

    @Field(() => CspScheduleRotationUpdateInput, {nullable:false})
    @Type(() => CspScheduleRotationUpdateInput)
    data!: CspScheduleRotationUpdateInput;

    @Field(() => CspScheduleRotationWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleRotationWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleRotationWhereUniqueInput, 'id'>;
}
