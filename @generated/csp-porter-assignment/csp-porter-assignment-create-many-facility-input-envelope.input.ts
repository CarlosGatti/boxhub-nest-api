import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentCreateManyFacilityInput } from './csp-porter-assignment-create-many-facility.input';
import { Type } from 'class-transformer';

@InputType()
export class CspPorterAssignmentCreateManyFacilityInputEnvelope {

    @Field(() => [CspPorterAssignmentCreateManyFacilityInput], {nullable:false})
    @Type(() => CspPorterAssignmentCreateManyFacilityInput)
    data!: Array<CspPorterAssignmentCreateManyFacilityInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
