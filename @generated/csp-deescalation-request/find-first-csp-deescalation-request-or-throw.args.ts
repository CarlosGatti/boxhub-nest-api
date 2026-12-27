import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspDeescalationRequestWhereInput } from './csp-deescalation-request-where.input';
import { Type } from 'class-transformer';
import { CspDeescalationRequestOrderByWithRelationInput } from './csp-deescalation-request-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspDeescalationRequestWhereUniqueInput } from './csp-deescalation-request-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspDeescalationRequestScalarFieldEnum } from './csp-deescalation-request-scalar-field.enum';

@ArgsType()
export class FindFirstCspDeescalationRequestOrThrowArgs {

    @Field(() => CspDeescalationRequestWhereInput, {nullable:true})
    @Type(() => CspDeescalationRequestWhereInput)
    where?: CspDeescalationRequestWhereInput;

    @Field(() => [CspDeescalationRequestOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspDeescalationRequestOrderByWithRelationInput>;

    @Field(() => CspDeescalationRequestWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspDeescalationRequestWhereUniqueInput, 'id' | 'facilityId_publicId'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CspDeescalationRequestScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CspDeescalationRequestScalarFieldEnum>;
}
