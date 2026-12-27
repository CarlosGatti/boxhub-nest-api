import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspOperationsFacilityWhereInput } from './csp-operations-facility-where.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityOrderByWithRelationInput } from './csp-operations-facility-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspOperationsFacilityWhereUniqueInput } from './csp-operations-facility-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspOperationsFacilityScalarFieldEnum } from './csp-operations-facility-scalar-field.enum';

@ArgsType()
export class FindFirstCspOperationsFacilityOrThrowArgs {

    @Field(() => CspOperationsFacilityWhereInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereInput)
    where?: CspOperationsFacilityWhereInput;

    @Field(() => [CspOperationsFacilityOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspOperationsFacilityOrderByWithRelationInput>;

    @Field(() => CspOperationsFacilityWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspOperationsFacilityWhereUniqueInput, 'id' | 'code' | 'scheduleUnitId'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CspOperationsFacilityScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CspOperationsFacilityScalarFieldEnum>;
}
