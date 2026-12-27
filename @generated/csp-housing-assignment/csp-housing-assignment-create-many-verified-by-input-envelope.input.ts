import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingAssignmentCreateManyVerifiedByInput } from './csp-housing-assignment-create-many-verified-by.input';
import { Type } from 'class-transformer';

@InputType()
export class CspHousingAssignmentCreateManyVerifiedByInputEnvelope {

    @Field(() => [CspHousingAssignmentCreateManyVerifiedByInput], {nullable:false})
    @Type(() => CspHousingAssignmentCreateManyVerifiedByInput)
    data!: Array<CspHousingAssignmentCreateManyVerifiedByInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
