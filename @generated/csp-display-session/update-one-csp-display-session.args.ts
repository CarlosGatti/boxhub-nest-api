import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspDisplaySessionUpdateInput } from './csp-display-session-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { CspDisplaySessionWhereUniqueInput } from './csp-display-session-where-unique.input';

@ArgsType()
export class UpdateOneCspDisplaySessionArgs {

    @Field(() => CspDisplaySessionUpdateInput, {nullable:false})
    @Type(() => CspDisplaySessionUpdateInput)
    data!: CspDisplaySessionUpdateInput;

    @Field(() => CspDisplaySessionWhereUniqueInput, {nullable:false})
    @Type(() => CspDisplaySessionWhereUniqueInput)
    where!: Prisma.AtLeast<CspDisplaySessionWhereUniqueInput, 'id' | 'tokenHash'>;
}
