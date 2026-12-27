import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspInmateWhereInput } from './csp-inmate-where.input';
import { Type } from 'class-transformer';
import { CspInmateOrderByWithRelationInput } from './csp-inmate-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspInmateWhereUniqueInput } from './csp-inmate-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspInmateScalarFieldEnum } from './csp-inmate-scalar-field.enum';

@ArgsType()
export class FindFirstCspInmateOrThrowArgs {

    @Field(() => CspInmateWhereInput, {nullable:true})
    @Type(() => CspInmateWhereInput)
    where?: CspInmateWhereInput;

    @Field(() => [CspInmateOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspInmateOrderByWithRelationInput>;

    @Field(() => CspInmateWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspInmateWhereUniqueInput, 'id' | 'facilityId_institutionalId'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CspInmateScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CspInmateScalarFieldEnum>;
}
