import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspDisplaySessionWhereUniqueInput } from './csp-display-session-where-unique.input';
import { Type } from 'class-transformer';
import { CspDisplaySessionCreateInput } from './csp-display-session-create.input';
import { CspDisplaySessionUpdateInput } from './csp-display-session-update.input';

@ArgsType()
export class UpsertOneCspDisplaySessionArgs {

    @Field(() => CspDisplaySessionWhereUniqueInput, {nullable:false})
    @Type(() => CspDisplaySessionWhereUniqueInput)
    where!: Prisma.AtLeast<CspDisplaySessionWhereUniqueInput, 'id' | 'tokenHash'>;

    @Field(() => CspDisplaySessionCreateInput, {nullable:false})
    @Type(() => CspDisplaySessionCreateInput)
    create!: CspDisplaySessionCreateInput;

    @Field(() => CspDisplaySessionUpdateInput, {nullable:false})
    @Type(() => CspDisplaySessionUpdateInput)
    update!: CspDisplaySessionUpdateInput;
}
