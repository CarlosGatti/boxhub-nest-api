import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingAssignmentCreateManyInmateInput } from './csp-housing-assignment-create-many-inmate.input';
import { Type } from 'class-transformer';

@InputType()
export class CspHousingAssignmentCreateManyInmateInputEnvelope {

    @Field(() => [CspHousingAssignmentCreateManyInmateInput], {nullable:false})
    @Type(() => CspHousingAssignmentCreateManyInmateInput)
    data!: Array<CspHousingAssignmentCreateManyInmateInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
