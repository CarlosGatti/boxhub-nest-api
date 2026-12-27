import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspShiftHandoffRequestWhereUniqueInput } from './csp-shift-handoff-request-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueCspShiftHandoffRequestOrThrowArgs {

    @Field(() => CspShiftHandoffRequestWhereUniqueInput, {nullable:false})
    @Type(() => CspShiftHandoffRequestWhereUniqueInput)
    where!: Prisma.AtLeast<CspShiftHandoffRequestWhereUniqueInput, 'id' | 'handoffId_requestId'>;
}
