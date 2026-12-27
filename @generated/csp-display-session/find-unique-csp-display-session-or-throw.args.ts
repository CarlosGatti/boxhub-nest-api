import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspDisplaySessionWhereUniqueInput } from './csp-display-session-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueCspDisplaySessionOrThrowArgs {

    @Field(() => CspDisplaySessionWhereUniqueInput, {nullable:false})
    @Type(() => CspDisplaySessionWhereUniqueInput)
    where!: Prisma.AtLeast<CspDisplaySessionWhereUniqueInput, 'id' | 'tokenHash'>;
}
