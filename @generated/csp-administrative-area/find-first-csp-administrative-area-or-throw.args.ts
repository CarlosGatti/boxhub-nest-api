import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspAdministrativeAreaWhereInput } from './csp-administrative-area-where.input';
import { Type } from 'class-transformer';
import { CspAdministrativeAreaOrderByWithRelationInput } from './csp-administrative-area-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspAdministrativeAreaWhereUniqueInput } from './csp-administrative-area-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspAdministrativeAreaScalarFieldEnum } from './csp-administrative-area-scalar-field.enum';

@ArgsType()
export class FindFirstCspAdministrativeAreaOrThrowArgs {

    @Field(() => CspAdministrativeAreaWhereInput, {nullable:true})
    @Type(() => CspAdministrativeAreaWhereInput)
    where?: CspAdministrativeAreaWhereInput;

    @Field(() => [CspAdministrativeAreaOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspAdministrativeAreaOrderByWithRelationInput>;

    @Field(() => CspAdministrativeAreaWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspAdministrativeAreaWhereUniqueInput, 'id' | 'facilityId_code'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CspAdministrativeAreaScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CspAdministrativeAreaScalarFieldEnum>;
}
