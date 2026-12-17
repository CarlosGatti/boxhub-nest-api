import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleRotationWhereUniqueInput } from './csp-schedule-rotation-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueCspScheduleRotationOrThrowArgs {

    @Field(() => CspScheduleRotationWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleRotationWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleRotationWhereUniqueInput, 'id'>;
}
