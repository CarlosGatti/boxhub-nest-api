import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspDisplaySessionWhereInput } from './csp-display-session-where.input';
import { Type } from 'class-transformer';
import { CspDisplaySessionOrderByWithRelationInput } from './csp-display-session-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspDisplaySessionWhereUniqueInput } from './csp-display-session-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspDisplaySessionScalarFieldEnum } from './csp-display-session-scalar-field.enum';

@ArgsType()
export class FindFirstCspDisplaySessionOrThrowArgs {

    @Field(() => CspDisplaySessionWhereInput, {nullable:true})
    @Type(() => CspDisplaySessionWhereInput)
    where?: CspDisplaySessionWhereInput;

    @Field(() => [CspDisplaySessionOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspDisplaySessionOrderByWithRelationInput>;

    @Field(() => CspDisplaySessionWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspDisplaySessionWhereUniqueInput, 'id' | 'tokenHash'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CspDisplaySessionScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CspDisplaySessionScalarFieldEnum>;
}
