import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentCreateWithoutFacilityInput } from './csp-porter-assignment-create-without-facility.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentCreateOrConnectWithoutFacilityInput } from './csp-porter-assignment-create-or-connect-without-facility.input';
import { CspPorterAssignmentCreateManyFacilityInputEnvelope } from './csp-porter-assignment-create-many-facility-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspPorterAssignmentWhereUniqueInput } from './csp-porter-assignment-where-unique.input';

@InputType()
export class CspPorterAssignmentUncheckedCreateNestedManyWithoutFacilityInput {

    @Field(() => [CspPorterAssignmentCreateWithoutFacilityInput], {nullable:true})
    @Type(() => CspPorterAssignmentCreateWithoutFacilityInput)
    create?: Array<CspPorterAssignmentCreateWithoutFacilityInput>;

    @Field(() => [CspPorterAssignmentCreateOrConnectWithoutFacilityInput], {nullable:true})
    @Type(() => CspPorterAssignmentCreateOrConnectWithoutFacilityInput)
    connectOrCreate?: Array<CspPorterAssignmentCreateOrConnectWithoutFacilityInput>;

    @Field(() => CspPorterAssignmentCreateManyFacilityInputEnvelope, {nullable:true})
    @Type(() => CspPorterAssignmentCreateManyFacilityInputEnvelope)
    createMany?: CspPorterAssignmentCreateManyFacilityInputEnvelope;

    @Field(() => [CspPorterAssignmentWhereUniqueInput], {nullable:true})
    @Type(() => CspPorterAssignmentWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspPorterAssignmentWhereUniqueInput, 'id'>>;
}
