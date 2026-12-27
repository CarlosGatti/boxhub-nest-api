import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspFacilityMemberWhereInput } from './csp-facility-member-where.input';
import { Type } from 'class-transformer';
import { CspFacilityMemberOrderByWithRelationInput } from './csp-facility-member-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspFacilityMemberWhereUniqueInput } from './csp-facility-member-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspFacilityMemberScalarFieldEnum } from './csp-facility-member-scalar-field.enum';

@ArgsType()
export class FindFirstCspFacilityMemberOrThrowArgs {

    @Field(() => CspFacilityMemberWhereInput, {nullable:true})
    @Type(() => CspFacilityMemberWhereInput)
    where?: CspFacilityMemberWhereInput;

    @Field(() => [CspFacilityMemberOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspFacilityMemberOrderByWithRelationInput>;

    @Field(() => CspFacilityMemberWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspFacilityMemberWhereUniqueInput, 'id' | 'facilityId_userId'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CspFacilityMemberScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CspFacilityMemberScalarFieldEnum>;
}
